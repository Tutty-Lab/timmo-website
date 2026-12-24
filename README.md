# Timmo Website

Trang bán hàng ở https://timmo.com.vn. HTML, CSS, JS tĩnh trong `site/`, không cần build.

| Phần | Ở đâu | Đăng lên thế nào |
| --- | --- | --- |
| `index.html` (quản lý tiệm), `dat-lich.html`, `tich-diem.html`, `privacy.html` | `site/` + `worker.mjs` | Push `main` là tự lên (`.github/workflows/publish.yml`) |
| 67 video hướng dẫn | `media/video/` + `video-worker.mjs` | Chạy tay: `npx wrangler deploy --config wrangler.video.jsonc` |

- Video nặng 137 MB nên **không nằm trong git**. Bản gốc ở thư mục `timmo-website-mau/video`.
- Trang chỉ còn dùng 3 video: `h01`, `h09` (trang chính), `b33` (đặt lịch). Clip xoá sổ và mật khẩu là ảnh động `anh/xoa-so.webp`, `anh/mat-khau.webp`, quay từ màn thật của app với dữ liệu giả. Trang Hướng dẫn đã bỏ, `huong-dan.html` chuyển về trang chính.
- Số tiền trên trang phải là số ví dụ. Không đưa lương thật của thợ lên, lương ví dụ để khoảng 1.000đ. Số ví dụ ghi "đ", không ghi € (riêng "40 lượt đặt, 1.500 € một tháng" ở `dat-lich.html#yeu-cau` là số ước tính chủ Timmo đưa, phải giữ chữ "ước tính"), nhưng độ lớn tính như euro (một khách khoảng 45đ) và để số lẻ cho giống thật, khớp với video đọc "15 đồng".
- Form cuối trang gửi `POST /`, `worker.mjs` lưu vào D1 `timmo-website-enquiries`, bảng `enquiries`. Chưa có thông báo khi có số mới, phải mở bảng ra xem:
  `npx wrangler d1 execute timmo-website-enquiries --remote --command "select * from enquiries order by id desc limit 20"`
- Tab trên cùng, chân trang và nút dưới đáy chép ở cả ba trang, sửa thì sửa cả ba. Phần dùng chung (hình vẽ nét, mặt người vẽ, chuyển động, video, gửi form) nằm trong `site/chung.js`, màu và khối nằm trong `site/style.css`.
- Kiểu trang: mỗi phần là một khối màu lớn bo tròn (xanh dương, xanh lá, đỏ, vàng, nền đêm), chữ to, thẻ trắng nổi, mỗi trang có vài nút cho khách bấm thử (Chốt sổ, Tính lương, Nhận khách, Cộng 1 điểm). Làm thêm phần mới thì ghép từ các khối có sẵn.
- **Không dùng ảnh người thật.** Chỉ ảnh tay đang làm móng, bàn ghế, lọ sơn. Mặt khách, mặt thợ là hình vẽ trong `chung.js`.
- Số điện thoại 01525 986 8888 nằm ở ba trang và trong câu báo lỗi của form (`chung.js`), đổi số thì đổi hết.
- Lương của Lan (`index.html#luong`) và các con số khác do mã trong trang tự tính ra, đổi một khoản thì tổng tự đổi.
- Cache: ảnh giữ 30 ngày trên máy khách (`site/_headers`), video 7 ngày (`video-worker.mjs`), HTML, CSS, JS luôn hỏi lại bản mới. **Thay ảnh thì đặt tên tệp mới**, không thì khách cũ còn thấy ảnh cũ tới 30 ngày.
- Ảnh dùng WebP, nén bằng `cwebp -q 76 -m 6`. Riêng ba ảnh `chia-se-*.jpg` hiện khi chia sẻ link nên để JPG, 1200 x 630.
- `timmo.com.vn/*` còn lại là app quản lý. Thêm tệp ở đường dẫn mới thì phải thêm `routes` trong `wrangler.jsonc` rồi chạy tay `npx wrangler triggers deploy --config wrangler.jsonc` **trước khi** push: GitHub Actions hiện đưa được bản mới lên nhưng báo lỗi ở bước gắn đường dẫn.

## Xem thử trên máy

```sh
npx wrangler dev --config wrangler.jsonc --local
```

## Bản cũ

`app/`, `public/`, `tests/` là bản Next.js trước đây, không còn được đăng. Bản chạy tới 22/12/2026 là version `d28d037b-5d3b-486a-947f-9ddf27d9e89f`, quay lại bằng `npx wrangler rollback d28d037b-5d3b-486a-947f-9ddf27d9e89f --name timmo-website`.
