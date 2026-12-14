type Lesson = [
  title: string,
  ...steps: [label: string, description: string, image: number][],
];
export const lessons: Lesson[] = [
  [
    "Từ trang tiệm đến giờ hẹn",
    [
      "Chuẩn bị trang đặt lịch",
      "Chủ tiệm kiểm tra dịch vụ, giá, thời lượng, giờ mở cửa và thợ phụ trách. Mở đường dẫn chia sẻ của tiệm để xem danh sách như khách.",
      0,
    ],
    [
      "Chọn dịch vụ và thợ",
      "Khách nhấn dấu cộng cạnh dịch vụ trong mục Service auswählen. Chọn thợ mong muốn hoặc không chỉ định, rồi nhấn Weiter zur Terminauswahl.",
      1,
    ],
    [
      "Chọn ngày và giờ",
      "Trong Datum & Uhrzeit, chọn ô giờ còn trống. Kiểm tra giá, nhấn Weiter, nhập thông tin liên hệ và xem lại trước khi gửi yêu cầu.",
      2,
    ],
  ],
  [
    "Ghi một lượt làm cho khách",
    [
      "Tạo bản ghi",
      "Trong Bản ghi, nhấn dấu cộng. Chọn khách vãng lai nếu khách đến trực tiếp. Kiểm tra đúng tiệm, ngày và giờ làm.",
      3,
    ],
    [
      "Chọn thợ và dịch vụ",
      "Chọn người thực hiện. Mở mục Có sẵn để chọn dịch vụ trong danh mục. Kiểm tra giá, thời lượng và giảm giá nếu có.",
      4,
    ],
    [
      "Kiểm tra sau khi lưu",
      "Nhấn Xác nhận rồi quay lại Bản ghi. Lọc theo thợ để đối chiếu giờ, dịch vụ và số tiền. Nếu có sai sót, gửi yêu cầu sửa theo quyền của bạn.",
      4,
    ],
  ],
  [
    "Đối chiếu cuối ngày",
    [
      "Kiểm tra số liệu",
      "Thợ rà soát lượt làm và kết thúc ngày của mình. Chủ tiệm mở Chốt sổ, chọn ngày và đối chiếu doanh thu, tổng lương, giảm giá với từng bản ghi.",
      5,
    ],
    [
      "Phân bổ giảm giá",
      "Ở mục Ai chịu giảm giá?, chọn tỷ lệ chủ chịu. Kiểm tra tổng của từng người trước khi nhấn Xác nhận chốt sổ. Thử các tỷ lệ trong demo trước khi dùng với dữ liệu thật.",
      5,
    ],
    [
      "Xem lương theo kỳ",
      "Mở Lương, chọn Ngày, Tuần hoặc Tháng. Chọn kỳ cần đối chiếu, kiểm tra cảnh báo ngày chưa chốt và xem chi tiết từng nhân viên.",
      6,
    ],
  ],
  [
    "Tích điểm theo lượt ghé",
    [
      "Chủ tiệm đặt quy tắc",
      "Chọn tích theo lượt hoặc theo dịch vụ. Thiết lập mốc thưởng và cách duyệt. Ví dụ này dùng 6 lượt đổi 1 voucher, thợ duyệt từng lượt.",
      7,
    ],
    [
      "Khách quét mã tại tiệm",
      "Quét QR, mở ứng dụng Loyalty, làm theo hướng dẫn đăng ký lần đầu và gửi yêu cầu tích điểm. Kiểm tra trạng thái chờ xác nhận.",
      8,
    ],
    [
      "Thợ xác nhận lượt",
      "Mở yêu cầu đang chờ. Đối chiếu khách, chọn thợ và dịch vụ thực tế rồi xác nhận. Khi đủ mốc, điểm được đổi thành voucher.",
      9,
    ],
    [
      "Khách dùng voucher",
      "Mở thẻ, kiểm tra voucher và hạn dùng. Khi đổi tại tiệm, xuất trình mã thẻ và hoàn tất bước xác nhận qua email.",
      10,
    ],
  ],
];
