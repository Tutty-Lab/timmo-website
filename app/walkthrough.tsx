"use client";
import { Fragment, useState, useRef } from "react";
import { Demo } from "./demo";
import { lessons } from "./lessons";
import { Stamps } from "./stamps";

const topics = ["Đặt lịch", "Ghi dịch vụ", "Chốt sổ và lương", "Tích điểm"];
const screens = [
  "services-mobile",
  "service-selected",
  "slot-selected",
  "03b-pick-staff",
  "03e-form-filled",
  "04b-settle-day",
  "05b-salary-month",
];
const examples = [
  ["Thưởng sau 6 lượt", "Mỗi lần ghé được 1 điểm"],
  ["Đang chờ duyệt", "Emma · Shellac Rosa"],
  ["Đã nhận voucher", "6 điểm đã đổi thành 1 voucher"],
  ["Voucher của Emma", "Xác nhận đổi qua email"],
];
export function Walkthrough() {
  const [topic, setTopic] = useState(0);
  const [step, setStep] = useState(0);
  const buttons = useRef<HTMLDivElement>(null);
  const [title, ...steps] = lessons[topic];
  const [label, , image] = steps[step];
  const example = examples[image - screens.length];
  function openLesson(t: number) {
    setTopic(t);
    setStep(0);
  }
  function move(next: number) {
    setStep(next);
    if (matchMedia("(max-width:800px)").matches) {
      requestAnimationFrame(() =>
        buttons.current
          ?.querySelector('button[aria-expanded="true"]')
          ?.scrollIntoView(),
      );
    }
  }
  return (
    <>
      <Demo openLesson={openLesson} />
      <div className="wrap" id="guide">
        <h2>Hướng dẫn sử dụng</h2>
        <p className="intro">
          Chọn công việc để xem từng bước trên điện thoại.
        </p>
        <div className="topics" role="group" aria-label="Chủ đề hướng dẫn">
          {topics.map((name, i) => (
            <button
              key={name}
              aria-pressed={topic === i}
              onClick={() => openLesson(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="tutorial">
          <div>
            <h3 id="guideTitle">{title}</h3>
            <div ref={buttons} id="steps">
              {steps.map(([name, body], i) => (
                <Fragment key={name}>
                  <button aria-expanded={i === step} onClick={() => setStep(i)}>
                    <span>{i + 1}</span>
                    {name}
                  </button>
                  {i === step && <p>{body}</p>}
                </Fragment>
              ))}
            </div>
          </div>
          <div className="device">
            {example ? (
              <div id="illustration">
                <small>Timmo Loyalty · Minh họa</small>
                <h3>{example[0]}</h3>
                <Stamps count={step < 2 ? 5 : 0} />
                {example[1]}
              </div>
            ) : (
              <img
                key={image}
                src={"/screens/" + screens[image] + ".png"}
                alt={label}
              />
            )}
          </div>
        </div>
        <div className="controls">
          <button
            id="prev"
            aria-label="Bước trước"
            disabled={!step}
            onClick={() => move(step - 1)}
          >
            Trước
          </button>
          <span aria-live="polite" id="progress">
            Bước {step + 1} / {steps.length}
          </span>
          <button
            id="next"
            aria-label="Bước tiếp"
            disabled={step === steps.length - 1}
            onClick={() => move(step + 1)}
          >
            Tiếp
          </button>
        </div>
        <aside>
          Ảnh hướng dẫn dùng tài khoản demo. Quy trình Loyalty là bản xem trước.
        </aside>
      </div>
    </>
  );
}
