# Timmo Website

Trang bán hàng ở https://timmo.com.vn. HTML, CSS, JS tĩnh trong `site/`, không cần build.

| Phần | Ở đâu | Đăng lên thế nào |
| --- | --- | --- |
| Bốn trang `index.html` (trang chủ), `chia-luong.html`, `tich-diem.html`, `dat-lich.html`, thêm `privacy.html` | `site/` + `worker.mjs` | Push `main` là tự lên (`.github/workflows/publish.yml`) |
| 67 video hướng dẫn | `media/video/` + `video-worker.mjs` | Chạy tay: `npx wrangler deploy --config wrangler.video.jsonc` |

- **Trang Chia lương mở ở https://timmo.com.vn/screens/chia-luong**, tệp là `site/chia-luong.html`, `worker.mjs` nối hai cái với nhau. Lý do: Cloudflare chỉ đưa vào trang này đúng các đường dẫn đã gắn, `/screens/*` có sẵn còn `/chia-luong.html` thì chưa, mở ra là app quản lý. Mã đăng web đang thiếu quyền "Workers Routes: Edit" nên chưa gắn thêm được. Gắn xong (dòng `chia-luong.html*` đã có trong `wrangler.jsonc`) thì đổi link ở bốn trang sang `/chia-luong.html`, vẫn để đường cũ chạy.
- **Hai việc nhờ app quản lý làm giúp**, nằm trong `public/_worker.js` của `timmo-hrm-frontend`: địa chỉ ngắn `timmo.com.vn/chia-luong` (và `/chia-luong.html`) chuyển sang trang Chia lương; link có đuôi như `timmo.com.vn/?fbclid=...` (Facebook, Zalo, Google hay gắn thêm) đưa về trang chủ. Cloudflare chỉ đưa vào trang này đúng `timmo.com.vn/` không đuôi, thiếu đoạn đó là khách bấm link thấy màn đăng nhập của app. Muốn đo quảng cáo bằng đuôi link thì phải sửa chỗ này, vì đuôi bị bỏ đi.
- Vì có trang nằm dưới `/screens/` nên ảnh, CSS, JS, link trong cả bốn trang đều viết từ gốc (`/anh/...`, `/style.css`), không viết tương đối.
- 67 video gốc nặng 137 MB nên **không nằm trong git**, các trang không còn gọi tới `/video/` nữa. Bản gốc ở thư mục `timmo-website-mau/video`.
- **Vòng khép kín bốn bước** (`.khep`) có ở hai chỗ, cùng một kiểu. Đầu trang chủ: đặt lịch, thợ ghi, lương với sổ, cộng điểm rồi khách quay lại. Trang Tích điểm: đặt lịch, app nhắc trước hẹn, làm xong cộng điểm, đủ điểm có quà. Ở giữa là ảnh tiệm. Chủ Timmo dặn: không vẽ mặt hoạt hình, nhìn là hiểu ngay, nhưng phải ra được ý mọi thứ nối kín với nhau trong Timmo. Bấm vào thẻ nào thì sang chỗ nói về phần đó.
- **Clip hiện sẵn trên trang, khách chỉ việc ấn Play** (chủ Timmo dặn: không giấu sau nút "Xem clip", không tự chạy). Clip nằm trong git vì ngắn, mỗi cái dưới 1,5 MB: `anh/chot-so.mp4`, `anh/xoa-so.mp4`, `anh/mat-khau.mp4` (trang chủ), `anh/tho-ghi.mp4`, `anh/xoa-so.mp4` (chia lương), `anh/khach-dat.mp4` (đặt lịch), hình hiện sẵn ở `bia/`. Ba clip có lời cắt từ video gốc `h09`, `h01`, `b33`: bỏ màn chữ mở đầu, đoạn giới thiệu cuối, nhãn "Hướng dẫn · Clip", và đổi giá trong clip đặt lịch từ € sang đ. Clip xoá sổ và mật khẩu không có tiếng, dựng từ màn thật của app với dữ liệu giả.
- Thêm clip mới: `<figure class="chieu"><video src="/anh/ten.mp4" poster="/bia/ten.webp" controls playsinline preload="none" aria-label="…"></video></figure>`, phần còn lại `chieu` trong `chung.js` lo: nút Play to, ấn là chạy tại chỗ có tiếng, clip khác đang chạy thì dừng, lướt đi thì dừng, hết clip về hình đầu. Nút Play đứng ở nửa phải phía dưới nên hình đầu phải để trống chỗ đó. Tệp `.mp4` phải đi qua `worker.mjs` (`run_worker_first` trong `wrangler.jsonc`) vì iPhone chỉ phát khi máy chủ trả từng khúc (206).
- Trang Hướng dẫn đã bỏ, `huong-dan.html` chuyển về trang chính.
- Số tiền trên trang phải là số ví dụ. Không đưa lương thật của thợ lên, lương ví dụ để khoảng 1.000đ. Số ví dụ ghi "đ", không ghi € (riêng "40 lượt đặt, 1.500 € một tháng" ở `dat-lich.html#yeu-cau` là số ước tính chủ Timmo đưa, phải giữ chữ "ước tính"), nhưng độ lớn tính như euro (một khách khoảng 45đ) và để số lẻ cho giống thật, khớp với video đọc "15 đồng".
- Form cuối trang gửi `POST /`, `worker.mjs` lưu vào D1 `timmo-website-enquiries`, bảng `enquiries`. Chưa có thông báo khi có số mới, phải mở bảng ra xem:
  `npx wrangler d1 execute timmo-website-enquiries --remote --command "select * from enquiries order by id desc limit 20"`
- **"Xoá được" phải có trên cả bốn trang** (chủ Timmo dặn, quan trọng): khối đỏ `.huyso` với máy huỷ giấy `.huy`, bấm một lần app hỏi lại, bấm lần nữa tờ giấy chạy vào máy. Tên nút, câu báo xong và câu "còn lại gì" ghi ở `data-nut`, `data-xong`, `data-con`, phần còn lại `mayHuy` trong `chung.js` lo. **Đầu cả bốn trang có khung trắng "Dữ liệu của tiệm, thích xoá thì xoá."** (`.cuatiem`), đứng ngay dưới đầu trang và trước tiêu đề, bấm vào là xuống khối đỏ (`#xoa`). Chủ Timmo dặn cực quan trọng: không bỏ, không thu nhỏ, trang mới cũng phải có. Câu này nằm cả trong ảnh và lời giới thiệu hiện khi gửi link. Chỉ ghi những gì app xoá thật: sổ và lương xoá hết các ngày đã qua (thợ, bảng giá vẫn còn), lịch hẹn xoá theo tuần, tháng hay tất cả lịch đã qua, khách tích điểm xoá từng người.
- Tab trên cùng, chân trang và nút dưới đáy chép ở cả bốn trang, sửa thì sửa cả bốn. Phần dùng chung (hình vẽ nét, mặt người vẽ, chuyển động, video, gửi form) nằm trong `site/chung.js`, màu và khối nằm trong `site/style.css`.
- **Lướt tới đâu phải thấy ngay tới đó** (chủ Timmo chê hiện chậm): chữ, số, hình luôn có sẵn, không giấu đi chờ hiệu ứng. Khối có lớp `hien` vừa ló lên thì `chung.js` đổi `cho` thành `chay`, chỉ trượt nhẹ hoặc đầy thanh màu trong khoảng nửa giây. Hiệu ứng nhiều bước chỉ chạy khi khách bấm nút, và xong trong khoảng một giây rưỡi. Ảnh phía dưới tải luôn sau khi trang mở xong.
- **Giọng viết: nói chuyện với chủ tiệm, như người thật nói** (chủ Timmo dặn nhiều lần). Mở đầu bằng chuyện họ đang gặp, hỏi thẳng họ, nói điều họ chưa để ý, rồi mới một câu Timmo làm gì. Câu mẫu của chủ Timmo: "Chủ tiệm ơi, bạn có biết thói quen người Đức là đặt lịch và mua sắm online không? Việc nhắn tin qua lại không phải là chăm sóc khách hàng bạn ạ, mà là đang đánh mất khách hàng đó", "Ai cũng biết máy làm thì nhanh, nhưng ai cũng sợ. Vậy đừng ngại, hãy để Timmo lo", "Tháng này tiệm chi tiêu như nào? Tiền marketing, tiền mua đồ, tiền voucher, bạn có nắm được không? Đây". Câu hỏi nhỏ đứng trước (`<span class="hd">` trong tiêu đề), câu trả lời to đứng sau. Tin nhắn và đánh giá của khách Đức viết tiếng Đức, dòng nhỏ bên dưới là nghĩa.
- Không viết khẩu hiệu, không lấy tên tính năng làm tiêu đề, không giọng bán hàng, không gạch ngang dài, không ghi "sắp có". Viết giọng Bắc: nhỡ, thế, thạo, chả, bạn ạ; không dùng lỡ, vậy đó, rành, giùm, xài, liền. Trang phải ngắn, thêm câu nào thì bớt câu trùng ý.
- **Đầu trang** theo icon "tm" thật của app: `anh/tm.webp` và `icon.png` cắt từ `timmo-hrm-frontend/public/assets/icons/pwa/icon-512.png`, chữ timmo như màn đăng nhập, nền xanh đêm và viền sáng ở tab đang mở cũng lấy màu từ đó. Trên điện thoại lướt xuống thì hàng logo trôi đi, còn lại bốn tab. Tệp `logo.svg` trong app là logo công ty, không dùng ở đây.
- Kiểu trang: mỗi phần là một khối màu lớn bo tròn (xanh dương, xanh lá, đỏ, vàng, nền đêm), chữ to, thẻ trắng nổi, mỗi trang có vài nút cho khách bấm thử (Chốt sổ, Tính lương, Nhận khách, Cộng 1 điểm, Xoá sổ cũ). Làm thêm phần mới thì ghép từ các khối có sẵn.
- **Không dùng ảnh người thật.** Chỉ ảnh tay đang làm móng, bàn ghế, lọ sơn. Mặt khách, mặt thợ là hình vẽ trong `chung.js`.
- **Khách tích điểm không phải cài app** (app tích điểm đổi ngày 24/12/2026): quét mã ở quầy, trang web mở ra, nhập email và mã 6 số, thợ xác nhận. `tich-diem.html` viết theo đúng các bước này ở bốn thẻ `#quet`, hai câu hỏi đầu `#hoi` và tờ giấy `#xoa`. App đổi cách vào thì sửa cả ba chỗ.
- Số điện thoại 01525 986 8888 nằm ở bốn trang và trong câu báo lỗi của form (`chung.js`), đổi số thì đổi hết.
- Lương của Lan (`chia-luong.html#luong`), chia cho hai thợ, tổng lương cả tiệm và các con số khác do mã trong trang tự tính ra, đổi một khoản thì tổng tự đổi.
- Cache: ảnh giữ 30 ngày trên máy khách (`site/_headers`), video gốc 7 ngày (`video-worker.mjs`), HTML, CSS, JS luôn hỏi lại bản mới. **Thay ảnh hay clip thì đặt tên tệp mới hoặc thêm số sau link** (`chia-se-tiem.jpg?2`), không thì khách cũ còn thấy ảnh cũ tới 30 ngày.
- Ảnh dùng WebP, nén bằng `cwebp -q 76 -m 6`. Riêng bốn ảnh `chia-se-*.jpg` hiện khi chia sẻ link nên để JPG, 1200 x 630.
- `timmo.com.vn/*` còn lại là app quản lý. Thêm tệp ở đường dẫn mới thì phải thêm `routes` trong `wrangler.jsonc` rồi chạy tay `npx wrangler triggers deploy --config wrangler.jsonc` **trước khi** push: GitHub Actions hiện đưa được bản mới lên nhưng báo lỗi ở bước gắn đường dẫn.

## Xem thử trên máy

```sh
npx wrangler dev --config wrangler.jsonc --local
```

## Bản cũ

`app/`, `public/`, `tests/` là bản Next.js trước đây, không còn được đăng. Bản chạy tới 22/12/2026 là version `d28d037b-5d3b-486a-947f-9ddf27d9e89f`, quay lại bằng `npx wrangler rollback d28d037b-5d3b-486a-947f-9ddf27d9e89f --name timmo-website`.
