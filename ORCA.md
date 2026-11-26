# ORCA.md — CÁCH VẬN HÀNH ORCA CHO DỰ ÁN BẢN ĐỒ ƯU THẾ

> Orca là phòng điều hành trên máy của Batina: chạy Codex, Antigravity (Gemini) và free-claude-code song song, mỗi agent trong một git worktree riêng, để chúng không ghi đè lên nhau. File này quy định cách dùng Orca cho dự án này. Định hướng dự án nằm ở `PLAN.md`; bảng việc nằm ở `TASKS.md`.

## 1. Thiết lập một lần

1. Thêm repo GitHub duy nhất của dự án vào Orca, lấy `main` làm nhánh gốc cho mọi worktree mới.
2. Kiểm tra cả 3 agent đều đăng nhập được trong Orca: Codex (gói ChatGPT Plus), Antigravity/Gemini (gói Gemini Pro), Claude Code qua free-claude-code (proxy).
3. Trong thư mục gốc repo phải có đủ: `PLAN.md`, `TASKS.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`. Agent nào mở phiên làm việc cũng phải đọc các file luật tương ứng trước (xem prompt mở phiên trong `PROMPTS.md` mục P0).

## 2. Quy ước đặt tên

- Worktree/branch theo agent và việc: `codex/payos-webhook`, `gemini/share-card-teaser`, `claude-local/hook-variants`...
- Mã việc lấy từ TASKS.md (ví dụ `S1-02`) và phải xuất hiện trong: tên branch (nếu gọn), tiêu đề PR, và mọi báo cáo của agent. Không có mã việc = việc không tồn tại.

## 3. Cách chạy theo "wave" (đợt việc)

1. **Wave chỉ chứa các việc không đụng nhau:** tối đa 3 agent chạy song song, mỗi agent giữ một nhóm file riêng (backend / frontend / nội dung nháp). Nếu hai việc cùng đụng một file, xếp chúng vào hai wave khác nhau, không chạy đồng thời.
2. **Coordinator không gõ code:** trong Orca, phiên điều phối (Claude hoặc Codex đóng vai coordinator theo setup orchestration) chỉ chia việc, theo dõi trạng thái, và tổng hợp kết quả để Batina duyệt. Agent thi công làm trong worktree con của mình.
3. **Thứ tự wave mẫu cho Sprint 1:**
   - Wave 1 (song song): Codex làm payOS thật (backend) + Antigravity làm thẻ share trước paywall (frontend) + free-claude-code sinh kho hook nội dung (file nháp, ngoài code chính).
   - Wave 2: review chéo — Codex review PR frontend, Antigravity/Muse review PR backend; sửa theo review.
   - Wave 3: Batina merge, deploy thử, tự làm trọn luồng trên điện thoại, ghi lỗi vào TASKS.md.
4. **Khi một agent hết quota/giới hạn:** chuyển việc *chưa bắt đầu* sang agent còn quota có cùng năng lực (việc bulk chuyển xuống free-claude-code; việc khó thì chờ quota hồi hoặc Batina quyết). Không chuyển việc đang dở dang giữa chừng sang agent khác — ghi lại trạng thái vào TASKS.md rồi mới chuyển.

## 4. Kỷ luật trong Orca

- Không mở hai phiên agent cùng sửa một worktree. Mỗi worktree chỉ một agent tại một thời điểm.
- Agent xong việc phải: đẩy branch, mở PR, dán báo cáo theo mẫu trong file luật của nó (AGENTS.md/GEMINI.md/CLAUDE.md), và cập nhật dòng việc của mình trong TASKS.md thành "Chờ review". Ngoài ra không tự ý nhận việc mới ngoài TASKS.md.
- Batina là người duy nhất bấm merge và deploy production. Agent chỉ deploy bản thử (preview/staging) khi TASKS.md cho phép.
- Cuối mỗi ngày làm việc: đóng các phiên agent đã xong, kiểm tra không còn worktree nào chứa thay đổi chưa commit mà không ai biết. Mọi thay đổi "lạc" phải hoặc thành PR, hoặc xóa có chủ đích — không để trôi.

## 5. An toàn

- Không cấu hình agent nào trong Orca với quyền bỏ qua phê duyệt (bypass) cho các lệnh: xóa file hàng loạt, ghi đè branch main, thay đổi secrets, deploy production.
- free-claude-code chạy qua proxy bên thứ ba: không mở cho nó các thư mục chứa secrets, file .env thật, hay khóa payOS. Chỉ cấp quyền trong phạm vi repo và các file nháp của nó.
