# VN–TW Partnership Radar

## Bối cảnh

- Prototype cho bài Final Individual Assignment của môn Marketing Strategy in the Digital Age, chương trình GMBA tại Tunghai University.
- Đối tượng mục tiêu: Business Development Managers tại các doanh nghiệp phần mềm vừa và nhỏ của Đài Loan đang tìm kiếm đối tác triển khai phần mềm tại Việt Nam.
- Mục tiêu: hỗ trợ người dùng đánh giá bằng chứng, xác định khoảng trống thông tin và chuẩn bị câu hỏi trước khi liên hệ đối tác.

## Nguyên tắc bắt buộc

1. Giữ toàn bộ nội dung giao diện bằng tiếng Anh.
2. Giữ nguyên nhận diện thương hiệu và bảng màu chủ đạo hiện tại. Bảng màu theo slide bìa của dự án: navy `#012075`, vàng hổ phách `#febd54`, nền trắng và xám lạnh `#f2f3f7`. Không dùng chữ vàng trên nền trắng vì thiếu tương phản. Bốn màu trạng thái (Supported, Partial, Unknown, Conflict) mang nghĩa riêng, không đổi theo màu thương hiệu.
3. Duy trì ba chế độ: Public Example, Practice Case và My Candidate.
4. Không thay đổi hoặc tự tạo thêm dữ liệu thực tế về CMC Global.
5. Không bổ sung dữ liệu giả, đánh giá giả hoặc kết quả khảo sát chưa được thực hiện.
6. Website phải hoạt động độc lập, không yêu cầu đăng nhập, backend hoặc dịch vụ trả phí.
7. Ưu tiên HTML, CSS và JavaScript thuần, giữ cấu trúc đơn giản và dễ bảo trì.
8. Đảm bảo trải nghiệm responsive trên desktop, tablet và mobile.
9. Không biến công cụ thành hệ thống chấm điểm chất lượng doanh nghiệp. Trọng số chỉ dùng để ưu tiên các vấn đề cần xác minh.
10. Tên phiên bản hiện tại là Prototype 03.1. Khi đổi phiên bản, cập nhật Header, phần About, hằng số `TOOL` trong `assets/js/config.js`, README và tệp này.

## Mã nguồn

Không có bước build. Mở `index.html` bằng trình duyệt để chạy, giữ thư mục `assets` bên cạnh.

- `index.html`: cấu trúc trang và nội dung cố định
- `assets/css/style.css`: màu sắc, bố cục, giao diện tablet và mobile
- `assets/js/config.js`: phiên bản, tiêu chí, trọng số mặc định, câu hỏi khảo sát, dữ liệu CMC Global
- `assets/js/state.js`: dữ liệu đang giữ trong trang và bản nháp
- `assets/js/rules.js`: kiểm tra trường bắt buộc, nguồn trùng, khuyến nghị, thứ tự câu hỏi
- `assets/js/export.js`: xuất văn bản, CSV và Notion
- `assets/js/view.js`: vẽ giao diện
- `assets/js/app.js`: sự kiện, điều hướng và khởi chạy trang

Các tệp JS là script thường, dùng chung phạm vi và phải nạp đúng thứ tự trên. Không chuyển sang ES module, vì khi đó mở trực tiếp từ máy sẽ không chạy.

Phiên bản hiện tại: Prototype 03.1. Tên tab hiển thị và hash (giữ nguyên hash để không hỏng liên kết đã chia sẻ):

- View Example (Public Example): `#cmc-global`, chỉ đọc
- Try the Scorecard (Practice Case): `#practice`, link pilot `?pilot`
- Evaluate a Partner (My Candidate): `#my-candidate`

Lưu trữ: không tự động lưu bất cứ dữ liệu nào. Chỉ nút "Save draft" trong Evaluate a Partner được ghi localStorage (khóa `partnership-radar:draft`). Không lưu câu trả lời của người tham gia khảo sát.
