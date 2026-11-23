# C01 — Nội dung beta về cách làm việc

## Nguồn và quyền sử dụng

- `D:/AI-Projects/QUIZ APP/Order Draft.txt` là tài liệu đầu vào cho ý tưởng tự khám phá qua câu hỏi tình huống và báo cáo gợi ý hành động. Bài đăng, sách, kho đề và nền tảng được nhắc trong bản đặt hàng là bối cảnh của đề bài.
- `src/data/quizData.ts` là dữ liệu nguyên mẫu trong repo. Bản beta dùng lại sáu khóa khía cạnh để tương thích với `src/beta/contract.ts`. Toàn bộ tình huống, lựa chọn, hồ sơ và báo cáo mẫu được Codex soạn mới bằng tiếng Việt cho C01.
- Bản beta dùng các tình huống giả định và không chép hoặc dịch câu hỏi, hồ sơ, thống kê hay nội dung từ nguồn bên ngoài. Hồ sơ phê duyệt của chủ dự án và xác nhận quyền sử dụng trước khi phát hành còn chờ ghi nhận.

## Danh sách kiểm tra biên tập

- [x] Viết 12 tình huống công việc, mỗi tình huống có bốn lựa chọn khả thi. Điểm thể hiện mức độ lựa chọn bộc lộ khía cạnh được hỏi, không xếp hạng cách làm tốt hay kém.
- [x] Phân hai câu cho mỗi khía cạnh và xen kẽ chúng qua hai lượt. Xoay thứ tự điểm `2–4–1–3`, `4–1–3–2`, `1–3–2–4`, `3–2–4–1` để mỗi mức điểm xuất hiện ba lần ở mỗi vị trí.
- [x] Dùng câu kết quả giới hạn trong phạm vi câu trả lời và một bước thử cụ thể cho từng hồ sơ. Bài dùng để tự nhìn lại cách làm việc. Các điểm không phục vụ chẩn đoán, tuyển dụng hoặc xếp hạng năng lực.
- [x] Có hồ sơ chung cho mọi trường hợp đồng hạng nhất. Báo cáo mẫu minh họa bảy ngày tìm nguyên nhân của một chênh lệch nhỏ, từ chọn ví dụ đến ghi lại bước sẽ dùng tiếp.
- [x] Chốt định danh nội dung `phong-cach-lam-viec` và phiên bản `1.0.0` cho bản soạn này. Giữ nguyên mã câu và mã lựa chọn trong phiên bản. Tăng phiên bản khi thay đổi nội dung câu, ý nghĩa lựa chọn hoặc cách tính điểm.
- [ ] Mời người đọc mục tiêu làm thử và kể lại cách họ hiểu tình huống, lý do chọn và cách đọc kết quả. Ghi lại câu khó phân biệt đáp án, cụm từ chưa rõ và điểm nào dễ bị hiểu thành nhận định về năng lực.
- [ ] Chủ dự án duyệt câu hỏi, hồ sơ, báo cáo mẫu và quyền sử dụng sau vòng đọc thử. Ghi người duyệt, ngày và phiên bản đã duyệt trước khi phát hành. Trạng thái hiện tại là chờ đọc thử và chờ duyệt.

## Ví dụ chấm tay

Đọc cột lựa chọn từ câu 1 đến câu 12. Các chữ `a`, `b`, `c`, `d` là mã lựa chọn theo thứ tự hiển thị trong dữ liệu. Cộng điểm hai câu của từng khía cạnh, mỗi tổng nằm trong khoảng 2–8. Bảng điểm ghi theo thứ tự sáng tạo, logic, kết nối, tự quan sát, thực thi, trực giác.

| Tình huống | Lựa chọn theo thứ tự câu | Tổng từng khía cạnh | Hồ sơ kỳ vọng |
| --- | --- | --- | --- |
| Logic đứng đầu | `a a c b a d c a a d c b` | `4, 7, 4, 4, 4, 4` | Tìm nguyên nhân từ dữ liệu |
| Logic và thực thi đồng hạng nhất | `a a c b d d c a a d d b` | `4, 7, 4, 4, 7, 4` | Nhiều cách làm cùng nổi bật |
| Sáu khía cạnh đồng điểm | `a d c b a d c b a d c b` | `4, 4, 4, 4, 4, 4` | Nhiều cách làm cùng nổi bật |
| Sửa câu 2 thành `b` từ lượt có hai khía cạnh đồng hạng nhất | `a b c b d d c a a d d b` | `4, 4, 4, 4, 7, 4` | Giữ nhịp cho việc đã chốt |

Trong lượt đầu, câu 2 chọn `a` được 4 điểm và câu 8 chọn `a` được 3 điểm, cộng thành 7 điểm logic. Nếu bỏ một câu hoặc nhập mã ngoài bốn lựa chọn, lượt làm chưa đủ điều kiện trả kết quả.
