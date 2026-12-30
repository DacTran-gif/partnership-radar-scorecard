# VN–TW Partnership Radar

## Bối cảnh

- Prototype cho bài Final Individual Assignment của môn Marketing Strategy in the Digital Age, chương trình GMBA tại Tunghai University.
- Đối tượng mục tiêu: Business Development Managers tại các doanh nghiệp phần mềm vừa và nhỏ của Đài Loan đang tìm kiếm đối tác triển khai phần mềm tại Việt Nam.
- Mục tiêu: hỗ trợ người dùng đánh giá bằng chứng, xác định khoảng trống thông tin và chuẩn bị câu hỏi trước khi liên hệ đối tác.

## Nguyên tắc bắt buộc

1. Giao diện mặc định bằng tiếng Anh, có thêm bản tiếng Trung phồn thể (văn phong Đài Loan). Tiếng Anh là bản gốc: khi sửa hoặc thêm câu chữ, cập nhật cả `assets/js/zh-Hant.js`.
2. Giữ nhận diện VN–TW và bảng màu Version 04 (biến màu ở đầu `style.css`): navy `#0b2350`, xanh `#1a51ba`, nền `#f3f6fb`, thẻ trắng, phông Inter. Vàng hổ phách `#febd54` chỉ dùng trên nền navy, trừ cửa sổ sáng đèn và đường nối trong hình skyline. Sáu màu trạng thái mang nghĩa riêng, luôn đi kèm chữ và biểu tượng.
3. Duy trì ba chế độ: Public Example, Practice Case và My Candidate. Hai chế độ đầu giữ khung gốc (sáu tiêu chí, bốn trạng thái, trọng số 25/20/20/15/10/10). My Candidate dùng khung mới (bảy tiêu chí, sáu trạng thái).
4. Không thay đổi hoặc tự tạo thêm dữ liệu thực tế về CMC Global.
5. Không bổ sung dữ liệu giả, đánh giá giả hoặc kết quả khảo sát chưa được thực hiện.
6. Website phải hoạt động độc lập, không yêu cầu đăng nhập, backend hoặc dịch vụ trả phí.
7. Ưu tiên HTML, CSS và JavaScript thuần, giữ cấu trúc đơn giản và dễ bảo trì.
8. Đảm bảo trải nghiệm responsive trên desktop, tablet và mobile.
9. Không biến công cụ thành hệ thống chấm điểm chất lượng doanh nghiệp. Trọng số chỉ dùng để ưu tiên các vấn đề cần xác minh.
10. Tên phiên bản hiện tại là Prototype Version 04. Khi đổi phiên bản, cập nhật footer, trang About, hằng số `TOOL` trong `assets/js/config.js`, README và tệp này.

## Liên hệ với môn học

Mục "Marketing strategy behind this tool" trong trang About & Methodology nối công cụ với kiến thức môn học: STP, Jobs to Be Done, Customer Perceived Value, Service-Dominant Logic, bằng chứng thay cho giả định, đàm phán đôi bên cùng có lợi. Khi sửa:

- Chỉ nêu khái niệm mà công cụ thực sự áp dụng. Không thêm khái niệm chỉ để cho đủ.
- Viết bằng lời của tác giả, không chép câu chữ hoặc hình trong slide, vì slide có bản quyền.
- Giữ rõ rằng đối tượng, nhu cầu và giá trị vẫn là giả thuyết cần kiểm chứng.

"What we can offer" và "What this partner may want" chỉ có trong New Assessment, không bắt buộc và không ảnh hưởng khuyến nghị.

## Mã nguồn

Không có bước build. Mở `index.html` bằng trình duyệt để chạy, giữ thư mục `assets` bên cạnh.

- `index.html`: cấu trúc trang và nội dung cố định
- `assets/css/style.css`: màu sắc, bố cục, giao diện tablet và mobile
- `assets/img/skyline-*.svg`: hình minh họa TP.HCM và Đài Bắc, vẽ mới, chỉ để trang trí. Đầu trang và chân trang, mỗi nơi một bản sáng và một bản tối. Hình không được đè lên chữ hoặc nút
- `assets/js/zh-Hant.js`: bản dịch tiếng Trung phồn thể, mỗi dòng là câu tiếng Anh và câu dịch
- `assets/js/i18n.js`: lớp ngôn ngữ, chọn ngôn ngữ và dịch trang. Chữ trên nút cố định phải đổi bằng `label()`, không gán `textContent`, để đổi ngôn ngữ không bỏ sót
- `assets/js/config.js`: phiên bản, tiêu chí, trọng số, trạng thái, ngưỡng quyết định (`RULES`), sáu mức khuyến nghị (`LEVELS`), câu hỏi khảo sát, dữ liệu CMC Global
- `assets/js/rules.js`: trường bắt buộc, nguồn trùng, khuyến nghị, thứ tự câu hỏi, cảnh báo. Không đọc hoặc sửa giao diện
- `assets/js/state.js`: dữ liệu đang giữ trong trang, các hồ sơ đã lưu, chuyển đổi bản nháp cũ
- `assets/js/brief.js`: Call Brief và thư hỏi bằng văn bản
- `assets/js/export.js`: xuất văn bản, CSV và Notion
- `assets/js/view.js`: vẽ giao diện
- `assets/js/app.js`: sự kiện, điều hướng và khởi chạy trang
- `docs/screenshots/`: ảnh trong README. Khi giao diện thay đổi rõ, chụp lại ảnh cho khớp. Không điền dữ liệu giả vào ảnh.

Các tệp JS là script thường, dùng chung phạm vi và phải nạp đúng thứ tự trên. Không chuyển sang ES module, vì khi đó mở trực tiếp từ máy sẽ không chạy.

Phiên bản hiện tại: Prototype Version 04. Tên tab hiển thị và hash (giữ nguyên hash để không hỏng liên kết đã chia sẻ):

- Example (Public Example): `#cmc-global`, chỉ đọc
- Practice (Practice Case): `#practice`, link pilot `?pilot`
- New Assessment (My Candidate): `#my-candidate`
- About & Methodology: `#about`

Ngôn ngữ và màn hình đầu:

- `?lang=zh-Hant` mở tiếng Trung. Nút trên đầu trang đổi ngôn ngữ mà không tải lại trang và giữ nguyên hash, `?pilot`, nội dung đang nhập.
- Giá trị lưu và so sánh luôn là tiếng Anh. Chỉ dịch khi hiển thị. Không dịch nội dung người dùng nhập.
- Thư hỏi đối tác và câu trả lời pilot ở Practice luôn bằng tiếng Anh.
- New Assessment mở ở Quick Screening. Kết quả chỉ hiện sau khi chọn trạng thái đầu tiên. Practice vẫn hiện kết quả từ đầu để câu trả lời pilot so sánh được.

## Quy tắc quyết định

- Ba ngưỡng 35%, 50%, 75% trong `RULES` là giả định của tác giả. Không trình bày như kết quả nghiên cứu.
- Unknown không bao giờ bị hiểu là năng lực yếu. Chỉ thất bại đã có bằng chứng mới dẫn tới Hold or reject.
- Quick Screening không bao giờ đưa ra khuyến nghị cao hơn Contact for clarification.
- Khi đổi quy tắc, sửa cả bảng trong README. Trang About tự đọc từ `config.js`.

Lưu trữ: không tự động lưu bất cứ dữ liệu nào. Chỉ các nút Save Draft, Duplicate và Delete trong New Assessment được ghi localStorage (khóa `partnership-radar:assessments`). Ngoại lệ duy nhất: khi mở trang, bản nháp của phiên bản cũ được chuyển sang khóa mới. Không lưu câu trả lời của người tham gia khảo sát.
