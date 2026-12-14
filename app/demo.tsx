import { useState, useEffect, useRef } from "react";
import { Stamps } from "./stamps";

const rewards = [
  { status: "5 / 6 lượt", action: "Khách gửi yêu cầu" },
  { status: "Đang chờ thợ xác nhận", action: "Thợ xác nhận lượt" },
  { status: "Đã nhận 1 voucher · 0 / 6 lượt mới", action: "Xem chốt sổ" },
];

function Options({
  values,
  current,
  suffix,
  select,
}: {
  values: number[];
  current: number;
  suffix: string;
  select: (value: number) => void;
}) {
  return (
    <div className="options">
      {values.map((v) => (
        <button key={v} aria-pressed={current === v} onClick={() => select(v)}>
          {v}
          {suffix}
        </button>
      ))}
    </div>
  );
}

export function Demo({ openLesson }: { openLesson: (topic: number) => void }) {
  const timeline = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState("booking");
  const [hour, setHour] = useState(14);
  const [discount, setDiscount] = useState(10);
  const [share, setShare] = useState(50);
  const [reward, setReward] = useState(0);
  const slot = hour + ":00 – " + hour + ":45";
  const net = 60 - discount;
  const owner = 30 - (discount * share) / 100;
  function reset() {
    setHour(14);
    setDiscount(10);
    setShare(50);
    setReward(0);
    location.hash = "booking";
  }
  useEffect(() => {
    function route() {
      const id = location.hash.slice(1);
      if (id === "demo") setStage("booking");
      if (["booking", "record", "loyalty", "hrm"].includes(id)) {
        setStage(id);
        timeline.current?.scrollIntoView();
      }
    }
    route();
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  return (
    <div id="demo">
      <div className="wrap">
        <h2>Một ngày ở tiệm Linh</h2>
        <p className="intro">
          Theo chân Emma từ khi chọn giờ đến khi nhận thưởng. Thử đổi giờ hẹn và
          mức giảm giá. Thao tác chỉ dùng dữ liệu mẫu.
        </p>
        <div className="timeline" ref={timeline}>
          <a href="#booking" aria-current={stage === "booking"}>
            <b>09:00</b>Đặt lịch
          </a>
          <a href="#record" aria-current={stage === "record"}>
            <b id="hour">{hour}:45</b>Ghi lượt
          </a>
          <a href="#loyalty" aria-current={stage === "loyalty"}>
            <b id="earnTime">{hour}:46</b>Tích điểm
          </a>
          <a href="#hrm" aria-current={stage === "hrm"}>
            <b>19:00</b>Chốt sổ
          </a>
        </div>
        <div className="stage" id="booking" hidden={stage !== "booking"}>
          <div>
            <small>Timmo Booking</small>
            <h3>Emma chọn giờ làm móng.</h3>
            <p>
              Emma mở trang đặt lịch của tiệm, chọn sơn Shellac với Linh. Thử
              chọn một giờ trống trên giao diện tiếng Đức.
            </p>
            <a href="#guide" onClick={() => openLesson(0)}>
              Cách thiết lập lịch hẹn
            </a>
          </div>
          <article lang="de">
            <strong>Shellac Rosa</strong>
            <p>Bei Linh · 45 Min. · 60 €</p>Freitag, 14. August
            <Options
              values={[11, 14, 16]}
              current={hour}
              suffix=":00"
              select={setHour}
            />
            <output id="chosen">{slot}</output>
            <button
              className="action"
              id="confirm"
              onClick={() => {
                location.hash = "record";
              }}
              lang="vi"
            >
              Chọn giờ và xem bản ghi
            </button>
          </article>
        </div>
        <div className="stage" id="record" hidden={stage !== "record"}>
          <div>
            <small>Timmo HRM</small>
            <h3>Linh ghi dịch vụ vừa làm.</h3>
            <p>
              Lịch hẹn cho biết khách dự định đến lúc nào. Sau khi làm xong,
              Linh kiểm tra dịch vụ và nhập khoản giảm giá thực tế.
            </p>
            <a href="#guide" onClick={() => openLesson(1)}>
              Cách tạo bản ghi
            </a>
          </div>
          <article>
            <strong>Emma · Shellac Rosa</strong>
            <p id="visit">Linh · {slot} · 60 €</p>
            <label htmlFor="discount">
              Giảm giá <b id="amount">{discount} €</b>
            </label>
            <input
              type="range"
              min="0"
              max="20"
              step="2"
              value={discount}
              onChange={(e) => setDiscount(e.target.valueAsNumber)}
              id="discount"
            />
            <output id="net">Khách trả {net} €</output>
            <button
              className="action"
              id="save"
              onClick={() => {
                location.hash = "loyalty";
              }}
            >
              Lưu bản ghi mẫu
            </button>
          </article>
        </div>
        <div className="stage" id="loyalty" hidden={stage !== "loyalty"}>
          <div>
            <small>Timmo Loyalty · Đang phát triển</small>
            <h3>Emma còn thiếu một lượt.</h3>
            <p>
              Tiệm tặng một voucher sau mỗi 6 lượt. Emma đã có 5 lượt. Thử gửi
              yêu cầu với vai trò khách, rồi xác nhận với vai trò thợ.
            </p>
            <a href="#hrm">Sang bước chốt sổ</a>
          </div>
          <article>
            <strong>Thẻ của Emma</strong>
            <output id="balance">
              <Stamps count={reward === 2 ? 0 : 5} />
              {rewards[reward].status}
            </output>
            <button
              className="action"
              id="earn"
              onClick={() => {
                reward === 2 ? (location.hash = "hrm") : setReward(reward + 1);
              }}
            >
              {rewards[reward].action}
            </button>
          </article>
        </div>
        <div className="stage" id="hrm" hidden={stage !== "hrm"}>
          <div>
            <small>Timmo HRM</small>
            <h3>Chủ và thợ chia thế nào?</h3>
            <p id="policy">
              Linh hưởng 50% của 60 € trước giảm. Hai bên cùng phân bổ khoản
              giảm {discount} €. Chọn tỷ lệ chủ chịu để so sánh phần mỗi người.
            </p>
            <a href="#record">Thay đổi giảm giá</a>
          </div>
          <article>
            Phần giảm giá chủ chịu
            <Options
              values={[0, 50, 100]}
              current={share}
              suffix="%"
              select={setShare}
            />
            <div className="bar">
              <div style={{ width: (owner / net) * 100 + "%" }}></div>
            </div>
            <output id="split">
              <div>Chủ nhận {owner} €</div>
              <div>Linh nhận {net - owner} €</div>
              <hr />
              Thực thu {net} €
            </output>
            <button
              className="action"
              id="reset"
              onClick={() => {
                reset();
              }}
            >
              Thử lại từ đầu
            </button>
          </article>
        </div>
      </div>
    </div>
  );
}
