import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Timmo — Phần mềm quản lý tiệm nail",
  description:
    "Khám phá Timmo Booking, HRM và Loyalty. Thử đặt lịch, tính tiền chia và xem hướng dẫn quản lý tiệm nail.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
