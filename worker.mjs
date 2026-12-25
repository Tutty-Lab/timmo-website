const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const text = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Form "Thử 1 tháng": lưu số điện thoại vào D1 `timmo-website-enquiries`. */
async function enquire(request, env, url) {
  const origin = request.headers.get("Origin");
  if (origin && new URL(origin).host !== url.host) return json({ saved: false }, 403);
  if (Number(request.headers.get("Content-Length") ?? 0) > 8192) return json({ saved: false }, 400);
  const { success } = await env.CONTACT_LIMIT.limit({
    key: request.headers.get("CF-Connecting-IP") ?? "unknown",
  });
  if (!success) return json({ saved: false }, 429);
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return json({ saved: false }, 400);
  // Ô ẩn: người thật không thấy, máy tự điền thì bỏ qua.
  if (text(body.website, 200)) return json({ saved: true });
  const phone = text(body.phone, 40);
  if (!/^[\d\s()+/.-]{7,26}$/.test(phone) || phone.replace(/\D/g, "").length < 7)
    return json({ saved: false }, 400);
  try {
    await env.CONTACTS.prepare(
      "INSERT INTO enquiries (name, phone, product, message) VALUES (?, ?, ?, ?)",
    )
      .bind(text(body.name, 80), phone, text(body.product, 80), text(body.message, 800))
      .run();
  } catch (error) {
    console.error("enquiry not saved", error);
    return json({ saved: false }, 500);
  }
  return json({ saved: true });
}

/** Clip .mp4: Safari trên iPhone chỉ phát khi máy chủ trả từng khúc (206), mà kho tệp tĩnh lúc nào cũng trả cả tệp. */
async function chunked(request, found) {
  const headers = new Headers(found.headers);
  headers.set("Accept-Ranges", "bytes");
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");
  if (request.method !== "GET" || !range || (!range[1] && !range[2]))
    return new Response(found.body, { status: 200, headers });
  const data = await found.arrayBuffer();
  const size = data.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  headers.delete("Content-Length");
  if (start > end) {
    headers.set("Content-Range", `bytes */${size}`);
    headers.set("Cache-Control", "no-store");
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  return new Response(data.slice(start, end + 1), { status: 206, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      if (request.method === "POST") return enquire(request, env, url);
      url.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }
    // Trang Chia lương mở ở /screens/chia-luong, vì Cloudflare chưa gắn /chia-luong.html vào trang này (xem README).
    if (/^\/screens\/chia-luong(\.html)?\/?$/.test(url.pathname)) {
      url.pathname = "/chia-luong.html";
      return env.ASSETS.fetch(new Request(url, request));
    }
    // Trang Hướng dẫn đã bỏ: đường dẫn cũ đưa về trang chính.
    if (url.pathname === "/huong-dan.html") return Response.redirect(`${url.origin}/`, 302);
    const found = await env.ASSETS.fetch(request);
    if (found.status === 200 && url.pathname.endsWith(".mp4")) return chunked(request, found);
    if (found.status !== 404) return found;
    // Lúc đang đổi bản, trang mới có thể gọi ảnh chưa có: đừng để máy khách nhớ lỗi 404 suốt 30 ngày.
    const headers = new Headers(found.headers);
    headers.set("Cache-Control", "no-store");
    return new Response(found.body, { status: 404, headers });
  },
};
