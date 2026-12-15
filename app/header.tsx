"use client";
import { useState, useRef, useEffect } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const phones = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!menu.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        menu.current?.focus();
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      phones.current?.style.setProperty(
        "--shift",
        String(motion.matches ? 0 : Math.min(1, Math.max(0, scrollY / 420))),
      );
    update();
    motion.addEventListener("change", update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      motion.removeEventListener("change", update);
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <header id="top">
      <nav className={open ? "open" : ""}>
        <a className="brand" href="#top" aria-label="Timmo trang chủ">
          timmo
        </a>
        <div className="links">
          <a href="#ecosystem">Sản phẩm</a>
          <a href="#demo">Trải nghiệm</a>
          <a href="#guide">Hướng dẫn</a>
          <a href="#faq">Hỏi đáp</a>
        </div>
        <a className="pill" href="https://hrm.timmo.com.vn/">
          Mở HRM
        </a>
        <button
          className="menu"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          ref={menu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Đóng" : "Menu"}
        </button>
      </nav>
      <div className="pitch">
        <h1>Cả tiệm trong tay.</h1>
        <p>
          Quản lý lịch hẹn, doanh thu và tiền chia cho thợ nail. <br />
          Xem hoạt động của tiệm ngay trên điện thoại.
        </p>
        <div className="actions">
          <a className="pill cta" href="#demo">
            Trải nghiệm demo
          </a>
          <a href="#guide">Cách sử dụng</a>
        </div>
        <div className="phones" ref={phones}>
          <div className="iphone">
            <img
              alt="Tạo bản ghi"
              src="/screens/03e-form-filled.png"
              width={390}
              height={844}
            />
          </div>
          <div className="iphone">
            <img
              alt="Trang chủ Timmo"
              src="/screens/01-home.png"
              width={390}
              height={844}
            />
          </div>
          <div className="iphone">
            <img
              alt="Chốt sổ"
              src="/screens/04b-settle-day.png"
              width={390}
              height={844}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
