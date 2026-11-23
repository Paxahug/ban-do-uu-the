# Chuẩn bị phát hành beta

## Kiểm tra trước khi public

- Biên tập viên ghi người duyệt, ngày và phiên bản trong [phiếu nội dung](C01-noi-dung.md) sau vòng đọc thử.
- Làm một lượt trên iPhone Safari và Android Chrome, sau đó mở từ trình duyệt trong Threads. Kiểm tra câu trước, tải lại để tiếp tục, thẻ PNG có dấu tiếng Việt, sao chép link, CTA và trạng thái gửi lại khi lỗi. Gắn `?qa=1` cho các lượt nghiệm thu để loại khỏi báo cáo.
- Chủ dự án xác nhận quyền phát hành, tài khoản Cloudflare, gói sử dụng và URL HTTPS. Beta dùng CTA quan tâm 19.000đ.

## Tạo gói phát hành để thử cấu hình

Lệnh sau tạo bản build riêng và kiểm tra cấu hình Wrangler trên máy. URL ví dụ dùng cho lần kiểm tra này.

```powershell
$env:QUIZ_PUBLIC_ORIGIN = 'https://quiz.example.com'
rtk proxy npm run build:release
rtk proxy npm exec -- wrangler deploy --config wrangler.production.example.jsonc --dry-run --outdir .wrangler/release
Remove-Item Env:QUIZ_PUBLIC_ORIGIN
```

Metadata dùng URL HTTPS không có UTM, ảnh PNG chung và tên quiz. Build local vẫn nằm trong `dist` và được gắn `noindex`. [Open Graph](https://ogp.me/)

## Sau khi chủ dự án duyệt public

1. Xác nhận URL dự kiến trên Cloudflare. Dùng `workers.dev` nếu chưa có domain riêng.
2. Tạo D1 mang tên `quiz-events-production` trong đúng tài khoản. Sao chép tệp mẫu sang `wrangler.production.jsonc` và điền ID D1 thực. Nếu đã có cơ sở dữ liệu dự kiến, kiểm tra tên và ID trước khi chạy migration.
3. Đặt `QUIZ_PUBLIC_ORIGIN` thành URL thật, chạy `npm run build:release` và chạy lại Wrangler với `--dry-run` trên cấu hình production. Kiểm tra HTML có đúng canonical và ảnh, rồi áp migration tới D1 production.
4. Deploy bằng cấu hình production đã kiểm tra, sau đó mở URL thật với `?qa=1`. Xác minh HTTPS, ảnh chia sẻ tải được và một lượt làm tạo đúng các sự kiện QA trong D1. Thử dán URL trong Threads/Facebook ở nơi xem được preview trước khi đăng.
5. Ghi lại commit, thời điểm, URL và Worker version đã phát hành. Nếu có lỗi chặn, dừng phân phối link và dùng phiên bản Worker tốt gần nhất nếu có. Giữ lại D1 để kiểm tra dữ liệu.

[D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/) · [Wrangler deploy](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy)

## Đọc phễu sau phát hành

Chạy [câu truy vấn phễu](../analytics/funnel.sql) trên D1 production. Chỉ đếm `is_qa = 0` khi báo cáo kinh doanh. Tỷ lệ bắt đầu dùng `started_sessions / landing_sessions`, hoàn tất dùng `completed_attempts / started_attempts`, dùng thẻ dùng `card_attempts / result_attempts`, và quan tâm dùng `interested_attempts / offer_attempts`. Nếu mẫu số bằng 0, ghi chưa có dữ liệu.
