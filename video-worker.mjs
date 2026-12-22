/** timmo.com.vn/video/*: Safari trên iPhone chỉ phát video khi máy chủ trả từng khúc (206). */
export default {
  async fetch(request, env) {
    if (request.method !== "GET" && request.method !== "HEAD")
      return new Response(null, { status: 405 });
    const asset = await env.ASSETS.fetch(new Request(request.url));
    if (asset.status !== 200) return new Response("Không có video này", { status: 404 });
    const data = await asset.arrayBuffer();
    const size = data.byteLength;
    const headers = new Headers({
      "Content-Type": "video/mp4",
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=604800",
    });
    const send = (bytes, status) => {
      headers.set("Content-Length", String(bytes.byteLength));
      return new Response(request.method === "HEAD" ? null : bytes, { status, headers });
    };
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");
    if (!range || (!range[1] && !range[2])) return send(data, 200);
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end) {
      headers.set("Content-Range", `bytes */${size}`);
      return new Response(null, { status: 416, headers });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    return send(data.slice(start, end + 1), 206);
  },
};
