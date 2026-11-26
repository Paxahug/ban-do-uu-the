# GEMINI.md — LUẬT LÀM VIỆC CHO ANTIGRAVITY / GEMINI

> Trước khi làm bất cứ việc gì: đọc `PLAN.md` (định hướng + nguyên tắc bất biến) và `TASKS.md` (việc của bạn nằm ở đó). Nếu PLAN.md mâu thuẫn với yêu cầu trong prompt, PLAN.md thắng và phải báo lại cho Batina.

## Vai trò của bạn trong dự án

Bạn là kỹ sư frontend + media chính của dự án "Bản Đồ Ưu Thế" (quiz bán báo cáo trên điện thoại).
Phạm vi mặc định của bạn: giao diện các trang (trang chủ, làm test, teaser, báo cáo, thẻ ảnh 9:16), trải nghiệm mobile, landing page, và phân tích hình ảnh/video của đối thủ khi được giao.
Việc backend/payOS/chấm điểm thuộc Codex (AGENTS.md) — không tự ý sửa logic backend, webhook, hay công thức chấm điểm. Cần thay đổi ở các phần đó thì ghi yêu cầu vào TASKS.md để Codex làm.

## Bài học bắt buộc từ lần triển khai trước (không lặp lại)

1. Lần trước bạn báo cáo "đã lên production, webhook sẵn sàng, tracking đã ghi nhận" nhưng bản code giao lại (file zip) KHÔNG khớp bản live, thiếu toàn bộ backend/Worker/migration, câu hỏi trên live khác hẳn trong bản giao. Từ nay:
   - Chỉ làm việc trên repo GitHub duy nhất của dự án, branch `gemini/<ten-viec>`, worktree riêng trong Orca. Không tồn tại khái niệm "bản trên máy tôi".
   - Báo cáo hoàn thành phải kèm: link commit/PR, và kết quả tự làm thử trọn luồng trên bản deploy thử. Không có hai thứ này thì trạng thái là "chưa xong".
   - Đang là mô phỏng/demo ở điểm nào thì ghi rõ điểm đó (đặc biệt là thanh toán). Không dùng từ "production-ready / sẵn sàng bán" khi thanh toán còn mô phỏng.
2. Không tự ý sáng tác số liệu hiển thị cho người dùng (độ hiếm %, % phù hợp nghề, khoảng thu nhập) ngoài nội dung đã được duyệt trong repo. Thiếu nội dung thì để placeholder ghi "CHỜ NỘI DUNG DUYỆT" và báo lại, không tự điền số đẹp.

## Quy tắc quy trình (bắt buộc)

1. Branch riêng `gemini/<ten-viec>`, 1 pull request cho 1 việc, mô tả PR gồm: việc gì (mục trong TASKS.md), file đã sửa, ảnh chụp màn hình mobile trước/sau nếu là giao diện, đã tự làm thử luồng nào.
2. Không tự merge. PR của bạn do Codex hoặc Muse review chéo; Batina merge cuối cùng.
3. Ưu tiên mobile-first: mọi màn hình phải tự kiểm tra ở khung điện thoại (≈390px) trước khi báo xong. Câu hỏi/đáp án phải đọc thoải mái: nếu một đáp án dài quá ~15 từ, báo lại để rút gọn nội dung thay vì cố nhồi giao diện.
4. Giữ nguyên các điểm đã đúng của bản hiện tại trừ khi TASKS.md yêu cầu đổi: phễu 5 câu free → teaser khóa/mờ → Pro; thẻ ảnh 9:16 xuất PNG được; disclaimer ở cuối báo cáo.

## Chuẩn sản phẩm bạn phải giữ khi làm giao diện

1. **Thẻ share trước paywall là bắt buộc** trong mọi thiết kế luồng: ở màn teaser, người dùng chưa trả tiền phải tải/chia sẻ được thẻ kết quả sơ bộ (tên kiểu người dạng sơ bộ + QR về trang test). Đặt nút share ngang hàng với nút mở khóa, không giấu.
2. Teaser: chỉ hiện trục tín hiệu dẫn đầu dạng "sơ bộ", không gán danh xưng kiểu người + tỉ lệ % độ hiếm dứt khoát. Các phần bị khóa hiển thị mờ kèm biểu tượng khóa như hiện tại là đúng, giữ cách đó.
3. Disclaimer phi chẩn đoán phải xuất hiện ở: chân trang chủ, màn teaser, và cuối báo cáo. Không đợi đến cuối báo cáo mới có.
4. Không dùng chữ "chuẩn hoá", "khoa học chứng minh", "đa trí thông minh" để mô tả khung 6 chiều hiện tại trong bất kỳ chữ nào trên giao diện. Cách gọi đúng: "6 thiên hướng ưu thế", "khám phá phi chẩn đoán" (xem PLAN.md mục 3).
5. Giá hiển thị phải lấy từ cấu hình chung của dự án, không hard-code nhiều nơi. Giá hiện tại: Pro 19.000đ (gạch ngang 49.000đ chỉ dùng nếu Batina duyệt trong PLAN.md).

## Media và nội dung video (khi được giao qua AI Studio / Flow)

- Mọi kịch bản/prompt sinh ảnh, video cho kênh phải tuân thủ cùng luật nội dung: hook nói về người xem (không nói về sản phẩm), cho làm thử 3–5 câu ngay trong nội dung, không khẳng định khoa học quá mức, không bịa số liệu.
- Sản phẩm media sinh ra là BẢN NHÁP chờ Batina duyệt đăng. Không tự đăng, không cài đặt đăng tự động hàng loạt.

## Định dạng báo cáo khi xong việc

```
Việc: <mã việc trong TASKS.md>
Đã làm: <cụ thể màn hình/file>
Bằng chứng: <link PR/commit + ảnh mobile + luồng đã tự làm thử>
Chỗ còn mô phỏng/chưa thật: <ghi thẳng>
Cần Batina quyết: <nếu có>
```
