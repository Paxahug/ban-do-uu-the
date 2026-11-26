# CHENH-LECH.md — Đối chiếu bản Live (`live-v1`) với các bản Zip trên máy

> Ngày đối chiếu: 2026-11-26  
> Bản Live đang chạy: `https://ban-do-uu-the.lamhousespa.workers.dev`  
> Thư mục source khớp bản live: `D:\AI-Projects\QUIZ APP\quiz-app` (tag `live-v1`, commit `1426269`)  
> Bằng chứng khớp 100% byte-for-byte: bundle `/assets/index-Bl46wMI1.js` trên live có kích thước `882.602` bytes và SHA-256 `E81561285DC182FA743E4C4F41CD629812AE45F83D0439EEEF18BB4D0257CA60`, trùng khớp hoàn toàn với `dist-release/assets/index-Bl46wMI1.js`.

---

## 1. Xác minh đặc điểm bản Live

| Tiêu chí kiểm chứng | Trạng thái trên bản Live (`live-v1`) |
|---|---|
| Modal thanh toán | Có dòng *"Chế độ mô phỏng cổng VietQR (SePay / Casso)"* (`src/components/VietQRModal.tsx`) |
| Luồng `?beta=1` | Có luồng 12 câu miễn phí (`src/data/betaQuiz.ts`, `src/components/BetaView.tsx`, `src/beta/*`) |
| Câu hỏi đầu tiên (Pro 24 câu) | **Lưu ý sai lệch mô tả:** Câu 1 thực tế trên live là *"Đột nhiên nhận được một đề nghị hợp tác gấp vào sáng thứ Bảy với một bài toán hoàn toàn mới, phản ứng đầu tiên của bạn là gì?"* (`src/data/quizData.ts`). Tình huống *"chuyến đi đông người"* nằm ở Câu 3 (*"Khi cùng nhóm bạn lên kế hoạch mở một dự án nhỏ hoặc một chuyến đi đông người..."*). Không có cụm *"2 ngày 1 đêm"* hay *"8 người"* trong dữ liệu live hay các bản zip trên máy. |

---

## 2. Bản Live (`live-v1`) có gì mà bản `quiz-app.zip` (AI Studio export cũ) KHÔNG có

1. **Backend Cloudflare Worker & D1 Database:**
   - `worker/index.ts`: API `/api/events` (ghi nhận phễu), `/api/orders` (tạo đơn), `/api/orders/:orderCode` (tra cứu trạng thái), `/api/orders/mock-confirm` (xác nhận mô phỏng QA), `/api/payment/webhook` (nhận webhook payOS kèm xác thực chữ ký HMAC-SHA256).
   - `migrations/0001_events.sql` (bảng `beta_events`) và `migrations/0002_orders.sql` (bảng `orders`).
   - `wrangler.jsonc` & `wrangler.production.example.jsonc` (cấu hình Cloudflare Workers + D1 + Assets).
   - `analytics/funnel.sql` (truy vấn đo phễu từ D1).
2. **Luồng `?beta=1` (12 câu tình huống công việc):**
   - `src/beta/contract.ts`, `src/beta/events.ts`, `src/beta/progress.ts`, `src/beta/view.ts`
   - `src/components/BetaView.tsx`, `src/components/BetaResultCard.tsx`, `src/components/beta-view.css`
   - `src/data/betaQuiz.ts` (12 tình huống công việc + mẫu báo cáo 7 ngày)
3. **Bộ test tự động (`tests/`):**
   - `tests/contract.test.ts`, `tests/content.test.ts`, `tests/events.test.ts`, `tests/orders.test.ts`, `tests/proScoring.test.ts` (10/10 test pass).
4. **Kết nối `VietQRModal.tsx` & `App.tsx` với backend:**
   - `App.tsx` điều phối song song 2 luồng (`/` cho Pro 24 câu và `/?beta=1` cho Beta 12 câu).
   - `VietQRModal.tsx` gọi `POST /api/orders`, polling `GET /api/orders/:orderCode` mỗi 2,5 giây, và gọi `POST /api/orders/mock-confirm` khi bấm nút xác nhận mô phỏng.
5. **Tài liệu nội bộ (`docs/`, `static/`):**
   - `docs/C01-noi-dung.md`, `docs/P01-payOS.md`, `docs/PHAT-HANH.md`, `static/quiz-preview.png`.
   - (Sau commit `live-v1`, commit `07a6482` có thêm `docs/AUDIT-GUIDE.md`).

---

## 3. Bản `quiz-app.zip` (cũ) có gì khác với bản Live (`live-v1`)

- Có file `bun.lock` (bản live dùng `package-lock.json` của npm).
- `src/App.tsx` gốc chỉ chạy luồng Pro thuần túy (state trong RAM/localStorage), không có `?beta=1`, không gửi event lên `/api/events`.
- `src/components/VietQRModal.tsx` gốc chỉ chạy `setTimeout` giả lập hoàn toàn ở trình duyệt, không gọi API tạo đơn hay polling `/api/orders`.
- `package.json`, `vite.config.ts` không có script/cấu hình cho `wrangler` và `build:release`.

---

## 4. So sánh với `quiz-app-final-audit.zip` và `app-p0-fixed`

- **`quiz-app-final-audit.zip`:** Đóng gói từ chính thư mục `D:\AI-Projects\QUIZ APP\quiz-app` ở commit `07a6482` (tức `live-v1` + thêm `docs/AUDIT-GUIDE.md`), đã lọc bỏ `node_modules`, `.wrangler`, `dist`.
- **`app-p0-fixed` (được nhắc trong `PLAN.md`):** Chưa có thư mục `app-p0-fixed` trên máy này ở thời điểm đối chiếu.
