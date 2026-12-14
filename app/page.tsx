import { Header } from "./header";
import { Products } from "./products";
import { Walkthrough } from "./walkthrough";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Products />
        <Walkthrough />
        <div className="wrap faq" id="faq">
          <h2>Câu hỏi thường gặp</h2>
          <div>
            <details>
              <summary>Tiệm mới nên bắt đầu từ đâu?</summary>
              <p>
                Trước tiên, nhập dịch vụ, giá, thời lượng và phân công thợ. Kiểm
                tra giờ làm của từng người rồi mở thử đường dẫn đặt lịch như một
                khách hàng. Cuối ngày đầu tiên, đối chiếu từng lượt trước khi
                chốt.
              </p>
            </details>
            <details>
              <summary>Khách có phải cài ứng dụng để đặt lịch?</summary>
              <p>
                Khách mở đường dẫn Booking trên trình duyệt. Timmo Loyalty là
                ứng dụng riêng đang phát triển cho thẻ điểm và voucher.
              </p>
            </details>
            <details>
              <summary>Khách không hẹn trước thì ghi thế nào?</summary>
              <p>
                Trong HRM, tạo bản ghi cho khách vãng lai. Chọn thời gian, thợ
                và dịch vụ thực tế rồi kiểm tra giá trước khi xác nhận.
              </p>
            </details>
            <details>
              <summary>Thợ và chủ tiệm có chốt sổ giống nhau?</summary>
              <p>
                Thợ kiểm tra các lượt của mình và kết thúc ngày làm việc. Chủ
                tiệm đối chiếu toàn bộ bản ghi, phân bổ giảm giá rồi chốt sổ của
                tiệm.
              </p>
            </details>
            <details>
              <summary>
                Tiền chia trong ví dụ có áp dụng cho thợ lương giờ?
              </summary>
              <p>
                Ví dụ chỉ tính một thợ hưởng 50% giá dịch vụ trước giảm. Thợ
                lương giờ hoặc lương cố định có quy tắc riêng. Phần chủ nhận
                chưa trừ các chi phí khác.
              </p>
            </details>
            <details>
              <summary>
                Tích điểm có đồng nghĩa với thanh toán bằng voucher?
              </summary>
              <p>
                Tích điểm ghi nhận lượt hoặc dịch vụ để nhận thưởng. Khi dùng
                voucher, tiệm cần kiểm tra voucher và xác nhận đổi. Không mặc
                định dữ liệu đã được đồng bộ giữa Loyalty và HRM.
              </p>
            </details>
          </div>
        </div>
      </main>
      <footer>
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <a className="brand" href="#top">
                timmo
              </a>
              <p>
                Phần mềm quản lý tiệm nail của{" "}
                <a href="https://tuttylab.vn/">TuttyLab</a>.
              </p>
            </div>
            <div>
              <h3>Sản phẩm</h3>
              <a href="#booking">Timmo Booking</a>
              <a href="#hrm">Timmo HRM</a>
              <a href="#loyalty">Timmo Loyalty</a>
            </div>
            <div>
              <h3>Hỗ trợ</h3>
              <a href="#demo">Trải nghiệm demo</a>
              <a href="#guide">Hướng dẫn sử dụng</a>
              <a href="#faq">Câu hỏi thường gặp</a>
            </div>
            <div>
              <h3>Liên hệ</h3>
              <a href="mailto:hoanghaip2005@tuttylab.vn">
                hoanghaip2005@tuttylab.vn
              </a>
              <a href="tel:+84387803007">+84 387 803 007</a>
              <a href="https://tuttylab.vn/">tuttylab.vn</a>
            </div>
          </div>
          <div className="company">
            <p>
              <b>Công ty TNHH TuttyLab</b> · Mã số thuế 0319610602
            </p>
            <address>
              Tầng 3, VietPhone Building, 320 Lê Quang Định, phường Bình Lợi
              Trung, TP. Hồ Chí Minh, Việt Nam
            </address>
          </div>
          <div className="legal">
            <span>© {new Date().getFullYear()} TuttyLab</span>
            <a href="/privacy.html">Chính sách quyền riêng tư</a>
            <a href="#top">Về đầu trang</a>
          </div>
        </div>
      </footer>
    </>
  );
}
