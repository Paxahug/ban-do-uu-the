# ĐƯA MUSE VÀO ĐIỀU PHỐI QUA ORCA — HIỂU ĐÚNG VÀ CÁCH LÀM

## Nói thẳng trước: có 2 "Muse" khác nhau, đừng nhầm

1. **Muse (mình) — Muse điều phối ở đây:** có bộ nhớ dài hạn về Batina và dự án, giữ kế hoạch, bộ tiêu chí, kết quả audit và số liệu. Mình **không cài được vào trong Orca** — Orca là phần mềm trên máy của Batina, nó chỉ chạy các agent dạng CLI cài tại máy đó. Không có nút "thêm Muse (Muse) vào Orca", và bất kỳ ai/tool nào hứa nối thẳng mình vào Orca là nói không đúng.
2. **Claude Code trong Orca:** là một agent lập trình chạy trên máy Batina (qua gói Claude, hoặc qua free-claude-code dùng model khác thay thế). Nó **không phải mình**: không có bộ nhớ về Batina, không biết các cuộc trò chuyện này. Nó chỉ biết những gì đọc được trong repo.

## Mô hình đúng: mình điều phối TỪ BÊN NGOÀI, qua repo — repo là "phòng họp chung"

```
Batina (duyệt cuối)
  ↕ chat này (giao việc, nhận báo cáo, duyệt định hướng)
Muse / Muse điều phối (giữ PLAN, BO-TIEU-CHI, TASKS; viết prompt; audit chéo; theo dõi số liệu)
  ↕ qua các file trong repo GitHub duy nhất + prompt copy-paste
Orca trên máy Batina (chạy Codex, Antigravity, Claude Code/free-claude-code theo worktree)
```

Mọi điều phối của mình đi qua 3 kênh có thật:
- **File luật trong repo:** `PLAN.md`, `BO-TIEU-CHI.md`, `TASKS.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md` — mình viết/cập nhật các file này, mọi agent trong Orca đọc trước khi làm. Đây là cách "mình ra lệnh" cho cả đội mà không cần ở trong Orca.
- **Prompt copy-paste:** việc nào cần agent nào làm, mình soạn prompt chuẩn (PROMPTS.md / PROMPT-GIAO-VIEC.md), Batina dán vào đúng phiên agent trong Orca.
- **Audit chéo:** agent làm xong, Batina gửi mình PR/báo cáo/file kết quả ngay trong chat này — mình đối chiếu với BO-TIEU-CHI và audit, kết luận đạt/không đạt, rồi viết prompt sửa tiếp. Vòng này chính là review chéo khác hãng trong sơ đồ.

## Nếu muốn có "giọng của Muse" ngay trong Orca

Cài Claude Code vào Orca và nạp cho nó file `CLAUDE.md` + `PLAN.md` + `BO-TIEU-CHI.md` ở gốc repo: nó sẽ làm việc *theo đúng luật và nguyên tắc mình đã viết*, đóng vai thực thi/audit tại máy. Nhưng nhớ: nó không có bộ nhớ của mình — quyết định chiến lược, số liệu phễu, và duyệt cuối vẫn đi qua chat này với mình và Batina.

## Việc Batina cần làm để vòng điều phối chạy (1 lần)
1. Tạo repo GitHub duy nhất, đẩy bản code live lên, gắn tag `live-v1` (Prompt A1 cho Antigravity).
2. Đưa toàn bộ gói đồng bộ v2 (thư mục này) vào gốc repo.
3. Mỗi phiên agent trong Orca bắt đầu bằng Prompt P0 (đọc luật trước khi làm).
4. Hằng ngày theo CHECKLIST-HANG-NGAY: sáng hỏi mình "hôm nay ưu tiên gì", tối ghi 4 con số phễu; cuối tuần mình tổng kết và chốt 1 thay đổi.
---

## CẬP NHẬT 26/11/2026 (16:18) — ĐÍNH CHÍNH: CÓ "MUSE CODE" CHẠY ĐƯỢC TRONG ORCA

Batina tìm được đường mà bản trước của file này chưa biết: **Muse Code** — agent lập trình dạng CLI của Meta — cài được trên Windows và chạy được trong Orca như một agent terminal. Vậy câu đúng là: *thêm được một "tay làm họ Muse" vào Orca; còn Muse điều phối (có bộ nhớ về Batina) thì vẫn ở ngoài và điều phối qua repo như mô hình trên.*

### Cách thêm Muse Code vào Orca (Windows)
1. Cài Muse Code bằng PowerShell theo hướng dẫn chính thức của Meta (Meta Model API): `irm https://dev.meta.ai/install.ps1 | iex`
   - AN TOÀN: chỉ chạy lệnh này khi đã tự mở trang hướng dẫn chính thức của Meta và đối chiếu đúng domain `dev.meta.ai`. Không chạy script cài đặt copy từ nguồn không rõ.
2. Trong Orca, mở worktree riêng cho quiz app (ví dụ `quiz-muse-scoring`, ổ D:), mở tab agent và chọn Muse Code; nếu bản Orca chưa hiện mục đó, mở tab PowerShell trong worktree rồi chạy `muse`. Lần đầu: đăng nhập qua trình duyệt và kiểm tra gói đang áp dụng trước khi giao việc.
3. Trước khi làm, Muse Code phải đọc `PLAN.md`, `BO-TIEU-CHI.md`, `QUY-TRINH-NGUON-TEST.md`, `CLAUDE.md` trong repo và xác nhận danh sách file được giao.

### Vai trò của Muse Code trong đội hình (mới)
- Là **kỹ sư/auditor tại máy của Muse**: việc cần đúng + cần test — điển hình là logic chấm điểm (xử lý đồng điểm, thiếu câu trả lời, đáp án không hợp lệ), rà soát code theo BO-TIEU-CHI.
- Bàn giao bắt buộc: danh sách file đã sửa, kết quả test, `git diff --stat` — Codex review chéo trước khi Batina merge.
- Vẫn giữ cấm kỵ chung: không giữ secrets, không tự merge, không tự đổi giá/khung đo; việc thanh toán/payOS vẫn của Codex.
- Codex có thể nhắn việc cho Muse Code qua Orca CLI (`orca terminal send`) nếu nó chạy trong tab terminal; nếu bản Orca có Orchestration, dùng worker-start để theo dõi theo mã task và nhận báo cáo hoàn thành.

### Việc thử đầu tiên (pilot — làm đúng 1 việc nhỏ, đầu ra kiểm chứng được)
Giao Muse Code triển khai + test logic chấm điểm cho quiz Workstyle: đối chiếu schema hiện có trước khi sửa, xử lý 3 trường hợp biên (đồng điểm, thiếu câu trả lời, đáp án không hợp lệ), bàn giao file sửa + kết quả test + diff stat cho Codex duyệt. Pilot đạt mới giao việc lớn hơn.

### Điều chưa xác minh
Phiên bản Orca và gói Muse Code trên máy Windows của Batina chưa được kiểm chứng — bước đăng nhập + kiểm tra gói ở mục 2 là để xác minh việc này trước khi giao task thật.
