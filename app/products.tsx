"use client";
import { useState } from "react";
import { Stamps } from "./stamps";

const products = [
  {
    name: "Booking",
    title: "Xếp lịch theo từng thợ",
    copy: "Khách chọn dịch vụ, thợ và giờ hẹn. Bạn xem ngay ai còn trống để nhận thêm khách.",
    action: "Thử đặt lịch",
    href: "#booking",
  },
  {
    name: "HRM",
    title: "Chốt sổ cuối ngày",
    copy: "Đối chiếu từng lượt làm, chia khoản giảm giá và xem số tiền mỗi thợ nhận.",
    action: "Thử chia tiền",
    href: "#hrm",
  },
  {
    name: "Loyalty",
    title: "Tích điểm cho khách quen",
    copy: "Thợ xác nhận lượt ghé. Khách theo dõi điểm và nhận voucher khi đủ mốc.",
    action: "Xem thử thẻ điểm",
    href: "#loyalty",
  },
];
export function Products() {
  const [active, select] = useState(0);
  const product = products[active];
  return (
    <section className="wrap" id="ecosystem" aria-labelledby="product-title">
      <h2 id="product-title">Hệ sinh thái Timmo</h2>
      <div className="suite" role="group" aria-label="Chọn sản phẩm">
        {products.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={active === i}
            aria-controls="product-panel"
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="product-panel" id="product-panel">
        <div className="product-copy" aria-live="polite">
          <h3>{product.title}</h3>
          <p>{product.copy}</p>
          {product.href === "#loyalty" && <small>Đang phát triển</small>}
          <a className="pill" href={product.href}>
            {product.action}
          </a>
        </div>
        <div className="window" data-index={active}>
          <div className="schedule" hidden={active !== 0}>
            <div className="toolbar">
              <b>Lịch hẹn</b>
              <span>Thứ Sáu, 14 tháng 8</span>
            </div>
            <div className="grid">
              <b></b>
              <b>Linh</b>
              <b>Mai</b>
              <b>An</b>
              <time>13:00</time>
              <div>
                Maniküre<small>Anna · 45 phút</small>
              </div>
              <div>
                Pediküre<small>Lea · 60 phút</small>
              </div>
              <i></i>
              <time>14:00</time>
              <div>
                Shellac Rosa<small>Emma · 45 phút</small>
              </div>
              <i></i>
              <div>
                Shellac<small>Eva · 45 phút</small>
              </div>
              <time>15:00</time>
              <div>
                Pediküre<small>Mia · 60 phút</small>
              </div>
              <div>
                Maniküre<small>Nora · 45 phút</small>
              </div>
              <i></i>
            </div>
          </div>
          <div className="summary" hidden={active !== 1}>
            <div className="toolbar">
              <b>Chốt sổ</b>
              <span>14 tháng 8</span>
            </div>
            <p>
              Dịch vụ Shellac Rosa <b>60 €</b>
            </p>
            <p>
              Giảm giá <b>−10 €</b>
            </p>
            <p>
              Thực thu <b>50 €</b>
            </p>
            <div className="bar">
              <div style={{ width: "50%" }}></div>
            </div>
            <div className="toolbar">
              <span>Chủ nhận 25 €</span>
              <span>Linh nhận 25 €</span>
            </div>
          </div>
          <div className="loyalcard" hidden={active !== 2}>
            <div className="toolbar">
              <b>timmo</b>
              <span>Emma</span>
            </div>
            <p>Tiệm Linh</p>
            <Stamps count={5} />
            <span>Thêm 1 lượt để nhận voucher</span>
          </div>
        </div>
      </div>
    </section>
  );
}
