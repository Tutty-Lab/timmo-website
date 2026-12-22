// Danh sách video hướng dẫn. File nằm ở video/<mã>.mp4, ảnh bìa ở bia/<mã>.jpg.
// [mã, tên, số giây, từ khoá tìm thêm, 1 = thợ cũng cần xem]
const GROUPS = [
  ["Đặt lịch", "Bắt đầu với tiệm của bạn", [
    ["b01", "Cửa hàng: ảnh bìa, tên, địa chỉ", 44, "", 0],
    ["b02", "Đường dẫn đặt lịch của tiệm", 34, "link", 0],
    ["b03", "Quy tắc đặt lịch và giờ mở cửa", 38, "", 0],
    ["b04", "Ngày đóng cửa", 39, "", 0]]],
  ["Đặt lịch", "Dịch vụ", [
    ["b05", "Nhóm dịch vụ và thêm dịch vụ", 41, "", 0],
    ["b06", "Tuỳ chọn, sửa, xoá dịch vụ", 47, "", 0]]],
  ["Đặt lịch", "Thợ", [
    ["b07", "Tạo tài khoản nhân viên", 49, "", 0],
    ["b08", "5 lưu ý khi tạo nhân viên", 44, "", 0],
    ["b09", "Hồ sơ thợ", 40, "", 0],
    ["b10", "Dịch vụ và giờ làm của thợ", 42, "", 0],
    ["b11", "Nghỉ phép của thợ", 41, "", 0],
    ["b12", "Số liệu thợ, thợ nghỉ việc", 41, "", 0],
    ["b13", "Chủ tiệm có tự nhận khách không", 36, "", 0]]],
  ["Đặt lịch", "App tự xếp lịch", [
    ["b14", "Xếp lịch thông minh: khách chọn thợ bất kỳ", 62, "", 0],
    ["b15", "Đích danh và bất kỳ khác nhau thế nào", 38, "", 0],
    ["b16", "Thợ báo nghỉ, lịch đi đâu?", 47, "", 0]]],
  ["Đặt lịch", "Lịch hẹn mỗi ngày", [
    ["b17", "Xem lịch và bộ lọc", 48, "", 0],
    ["b18", "Chi tiết một lịch hẹn", 38, "", 0],
    ["b19", "Khách vãng lai, ghi chú", 37, "", 0],
    ["b20", "Đặt lịch hộ khách gọi điện", 47, "", 0],
    ["b21", "Một khách nhiều dịch vụ", 50, "", 0],
    ["b23", "Cảnh báo trùng giờ", 50, "", 0],
    ["b24", "Cột yêu cầu và giới hạn 3 yêu cầu", 50, "", 0],
    ["b25", "Sửa lịch hẹn", 41, "", 0],
    ["b26", "Kéo thả và khay chờ", 46, "", 0],
    ["b27", "Hoàn tất, không tới, huỷ", 39, "", 0],
    ["b28", "Lịch cần xử lý, tìm lịch", 40, "", 0]]],
  ["Đặt lịch", "Khách hàng", [
    ["b33", "Khách đặt qua mạng trông thế nào", 51, "online", 0],
    ["b22", "Email xác nhận cho khách", 43, "", 0],
    ["b29", "Danh sách khách hàng", 39, "", 0],
    ["b30", "Lịch sử khách, chặn và bỏ chặn", 35, "", 0]]],
  ["Đặt lịch", "Thông báo và số liệu", [
    ["b31", "Chuông và thông báo trên điện thoại", 31, "", 0],
    ["b32", "Email tóm tắt, nhắc lịch cho thợ", 34, "", 0],
    ["b34", "Thống kê", 32, "", 0],
    ["b35", "Nhật ký hoạt động", 32, "", 0],
    ["b36", "Giải phóng bộ nhớ", 33, "an toàn bảo mật dữ liệu", 0]]],
  ["Quản lý tiệm", "Ghi lượt làm", [
    ["h01", "Thợ chấm công chưa tới 4 giây", 51, "", 1],
    ["h02", "Hai thợ làm chung một khách", 61, "", 1],
    ["h03", "Khách mua thêm cái giũa", 55, "", 1],
    ["h04", "Giảm giá cho khách, ai chịu?", 55, "", 0],
    ["h05", "Khách trả bằng phiếu quà tặng", 59, "voucher", 1],
    ["h06", "Một khách, đủ thứ", 65, "", 1],
    ["h07", "Đông khách, lễ tân ghi hộ", 65, "", 0],
    ["h08", "Chủ chấm công: ghi và sửa bản ghi", 61, "", 0],
    ["h30", "Tìm lại một bản ghi cũ", 57, "", 0]]],
  ["Quản lý tiệm", "Chốt sổ và lương", [
    ["h09", "Chốt sổ cuối ngày", 58, "", 0],
    ["h10", "3 cách tính lương", 62, "", 0],
    ["h11", "Đổi cách tính lương từ một ngày", 55, "", 0],
    ["h12", "Thợ tự xem thu nhập", 58, "", 1],
    ["h24", "Bảng lương cả tiệm", 54, "", 0],
    ["h25", "Cài cách chia giảm giá", 60, "", 0],
    ["h26", "Thợ lương cứng nghỉ, trừ lương", 59, "", 0],
    ["h29", "Thợ xem ngày đã chốt", 45, "", 1]]],
  ["Quản lý tiệm", "Nghỉ và ứng lương", [
    ["h13", "Thợ xin ứng lương", 64, "", 1],
    ["h14", "Thợ xin nghỉ, lịch khách tự chuyển", 66, "", 1],
    ["h15", "Lịch nghỉ của tiệm", 52, "", 0],
    ["h16", "Ngày không có bản ghi", 46, "", 0]]],
  ["Quản lý tiệm", "Lịch và giờ mở cửa", [
    ["h22", "Lịch trong ngày theo từng thợ", 46, "", 0],
    ["h28", "Thợ xem lịch của mình", 50, "", 1],
    ["h27", "Đổi giờ mở cửa", 58, "", 0]]],
  ["Quản lý tiệm", "Cài đặt tiệm", [
    ["h17", "Thêm thợ, gửi tài khoản", 52, "", 0],
    ["h18", "Bảng giá dịch vụ", 59, "", 0],
    ["h19", "Phiếu quà tặng của tiệm", 61, "voucher", 0],
    ["h31", "Giao quyền quản lý cho lễ tân", 60, "an toàn bảo mật dữ liệu", 0],
    ["h21", "Dữ liệu của tiệm: xem và dọn", 55, "an toàn bảo mật dữ liệu", 0]]],
  ["Quản lý tiệm", "Thu chi và thống kê", [
    ["h20", "Chi tiêu và ảnh hoá đơn", 55, "", 0],
    ["h23", "Thống kê ngày, tuần, tháng", 60, "", 0]]],
];
