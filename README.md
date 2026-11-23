# Bản Đồ Ưu Thế

Preview gồm 12 câu tình huống công việc, thẻ PNG và CTA quan tâm báo cáo 19.000đ. Beta chưa thu tiền.

## Preview local

Cần Node.js 26 và npm. Từ thư mục dự án:

```powershell
rtk npm ci
rtk npm run lint
rtk npm test
rtk npm run build
rtk proxy npm exec -- wrangler d1 migrations apply quiz-events-local --local
rtk proxy npm run preview:local
```

Mở http://127.0.0.1:8787/?qa=1. Preview chỉ nghe trên loopback, mọi sự kiện là QA. Dữ liệu D1 local nằm trong `.wrangler`. Không cần tài khoản Cloudflare cho preview.

## Đọc phễu QA

```powershell
rtk proxy npm exec -- wrangler d1 execute quiz-events-local --local --command "SELECT event_name, COUNT(*) AS total FROM beta_events WHERE is_qa = 1 GROUP BY event_name ORDER BY event_name"
```

Khi public, lấy `is_qa = 0` theo phiên bản, kênh và thời gian. Bắt đầu dùng số phiên bắt đầu duy nhất chia cho phiên landing. Hoàn tất dùng lượt bắt đầu làm mẫu số. Tải/chia sẻ lấy hợp hai sự kiện, mẫu số là lượt xem kết quả. Ý định mua dùng lượt thấy đề nghị. Đáp án chỉ lưu trên thiết bị beta.

Xem [quy trình phát hành](docs/PHAT-HANH.md) để kiểm tra nội dung, QA thiết bị thật, cấu hình D1 production và ảnh khi dán link công khai. [Truy vấn phễu](analytics/funnel.sql) tổng hợp theo phiên bản và nguồn truy cập.
