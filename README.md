# Timmo Website

Bản chính dùng Next.js App Router, React, TypeScript và CSS. Giao diện B dùng Be Vietnam Pro và ảnh demo cục bộ. Booking, HRM và xem trước Loyalty chỉ thao tác trên dữ liệu mẫu trong trình duyệt.

## Phát triển

Dùng Node.js 22 và npm. Chạy trong thư mục timmo-website.

```sh
npm ci
npm run dev
```

Mở [localhost:3000](http://127.0.0.1:3000). Thay đổi trang ở app/page.tsx, giao diện ở app/globals.css, dữ liệu hướng dẫn ở app/lessons.ts. Ảnh và phông chữ nằm trong public.

## Kiểm tra bản xuất tĩnh

```sh
npm run typecheck
npm run build
npm test
npm run preview
```

Bản build nằm trong out/. Xem qua [localhost:3077](http://127.0.0.1:3077). Lệnh preview dùng Python 3 để phục vụ riêng thư mục out ở localhost. Nếu cổng đã chạy bản preview có thể mở ngay. Playwright tự khởi động preview khi cần. Windows dùng Edge. Hệ điều hành khác dùng Chromium qua `npx playwright install chromium`.

Kiểm thử menu, ba sản phẩm, lịch hẹn, tiền chia, voucher, 13 bước hướng dẫn và FAQ ở 320, 390, 820, 1024, 1440 px. Hai ảnh toàn trang nằm trong test-results sau khi chạy.
