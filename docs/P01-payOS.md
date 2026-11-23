# P01 — Khảo sát payOS cho Quiz App

Khảo sát ngày 23/11/2026, dựa trên tài liệu công khai của payOS.

**Quyết định beta:** Giữ CTA beta hiện tại. Chưa bật thu tiền qua payOS hoặc dùng kết quả chuyển hướng để mở khóa nội dung. Hosted Page là phương án khả thi sau beta, khi đã xác nhận điều kiện của tài khoản nhận tiền và kiểm thử được luồng xác nhận, cấp quyền và đối soát.

## Thông tin đã đối chiếu từ nguồn công khai

### KYC, ngân hàng và thời gian kích hoạt

- **Xác thực tổ chức (KYC).** Cá nhân/hộ kinh doanh dùng CCCD/CMND và họ tên. Doanh nghiệp dùng MST/GPKD. Cả hai luồng yêu cầu chuyển khoản xác thực đúng số tiền và nội dung từ tài khoản ngân hàng trùng tên tổ chức. Tài liệu cũng mô tả bước nộp hồ sơ xác thực thủ công nếu hệ thống không tìm thấy CCCD/MST. Sau khi xác thực, tài khoản ngân hàng liên kết để nhận tiền phải trùng tên tổ chức. [Hướng dẫn xác thực tổ chức](https://payos.vn/docs/huong-dan-su-dung/xac-thuc-to-chuc/)
- **Ngân hàng nhận tiền.** Tổng quan tháng 7/2025 liệt kê MB, OCB, KienlongBank, ACB và BIDV cho cá nhân, và MB, KienlongBank, OCB, BIDV, Shinhan Bank và ACB cho doanh nghiệp. payOS có hướng dẫn riêng cho VPBank NEOBiz và đã công bố thêm MSB cá nhân cùng Vietcombank QR cho doanh nghiệp/hộ kinh doanh. Điều kiện phụ thuộc loại tài khoản và phương thức liên kết. Ví dụ, luồng BIDV doanh nghiệp yêu cầu mã VA BILLING. [Danh sách tháng 7/2025](https://payos.vn/3-phut-hieu-ro-ve-payos/) · [VPBank NEOBiz](https://payos.vn/docs/huong-dan-su-dung/kenh-thu/ket-noi-tai-khoan/ngan-hang-vpbank/) · [MSB cá nhân](https://payos.vn/msb-ca-nhan/) · [Vietcombank QR](https://payos.vn/payos-ra-mat-vietcombank-qr/) · [BIDV](https://payos.vn/docs/huong-dan-su-dung/kenh-thu/ket-noi-tai-khoan/ngan-hang-bidv/)
- **Thời gian kích hoạt.** Sau khi xác thực email và tổ chức, cần liên kết ngân hàng rồi tạo kênh thu. Xác thực tổ chức có thể tự động khi chuyển khoản khớp. FAQ lưu ý giao dịch xác thực từ 22h đến 5h có thể được ngân hàng ghi nhận vào ngày hôm sau. Mốc đăng ký 5 phút trên trang sản phẩm mô tả bước đăng ký. Hướng dẫn VPBank NEOBiz nêu tối đa 5 phút cho riêng bước xử lý kết nối sau khi ký số thành công. Các nguồn đã kiểm tra chưa nêu SLA chung từ đăng ký đến khi kênh thu sẵn sàng, hay SLA cho hồ sơ xác thực thủ công. [Quy trình thiết lập](https://payos.vn/3-phut-hieu-ro-ve-payos/) · [Xác thực tổ chức](https://payos.vn/docs/huong-dan-su-dung/xac-thuc-to-chuc/) · [FAQ tích hợp](https://payos.vn/docs/cau-hoi-thuong-gap/) · [Kênh thu](https://payos.vn/thu-ho/) · [VPBank NEOBiz](https://payos.vn/docs/huong-dan-su-dung/kenh-thu/ket-noi-tai-khoan/ngan-hang-vpbank/)

### Phí và hạn mức kênh thu

- **Ưu đãi công khai.** Bài ngày 21/07/2025 nêu FREE100 và PIONEER500 với tổng 600 giao dịch miễn phí, cùng ưu đãi doanh nghiệp lên đến 1.000 giao dịch tùy điều kiện. Trang kênh thu công bố gói KienlongBank miễn phí không giới hạn cho cá nhân/hộ kinh doanh từ 23/01/2026. Thông báo ra mắt Vietcombank QR nêu chương trình miễn phí 100.000 giao dịch cho khách hàng sử dụng kết nối này. Đây là thông tin theo từng chương trình công bố. [Tổng quan gói dịch vụ](https://payos.vn/3-phut-hieu-ro-ve-payos/) · [Kênh thu](https://payos.vn/thu-ho/) · [Ưu đãi Vietcombank QR](https://payos.vn/payos-ra-mat-vietcombank-qr/)
- **Giá tham khảo công khai.** Bảng payOS đính kèm bài ngày 21/07/2025 ghi gói Pro theo hạn mức đơn trong một năm.

  | Hạn mức đơn | Giá công bố (VND/gói) |
  | ---: | ---: |
  | 1.000 | 1.990.000 |
  | 5.000 | 7.900.000 |
  | 20.000 | 25.900.000 |
  | 50.000 | 59.000.000 |
  | 100.000 | 99.900.000 |

  Bài viết mô tả Flex tính theo tỷ lệ trên giá trị đơn thanh toán thành công và Enterprise định giá theo thỏa thuận. [Bảng giá công khai](https://payos.vn/uploads/image_6_869d23750a.png) · [Mô tả các gói](https://payos.vn/3-phut-hieu-ro-ve-payos/)
- **Giới hạn gọi API.** Tài liệu nêu HTTP `429` khi gọi quá nhiều và chưa công bố ngưỡng cụ thể ở trang hướng dẫn tích hợp. Hạn mức theo gói ở trên được công bố theo số đơn/giao dịch. [Tài liệu tích hợp payOS](https://payos.vn/docs/)

### Hosted Page, môi trường test và webhook

- **Hosted Page.** Máy chủ tạo link qua `POST /v2/payment-requests` bằng thông tin của kênh thu rồi chuyển người dùng đến `checkoutUrl` do payOS trả về. Người dùng quét VietQR trên trang của payOS. `returnUrl` và `cancelUrl` phục vụ giao diện. Khi đánh giá tích hợp cho Quiz App, quyết định mở khóa phải dựa trên trạng thái và số tiền đã được máy chủ xác minh qua webhook hoặc tra cứu API. [Hosted Page](https://payos.vn/docs/checkout/quick-start-payos-hosted-page/) · [Return URL](https://payos.vn/docs/du-lieu-tra-ve/return-url/) · [payOS API](https://payos.vn/docs/api/)
- **Môi trường test.** Tài liệu kỹ thuật chuyên biệt ghi chưa có sandbox/staging riêng, hướng dẫn dùng tài khoản cá nhân đã xác thực và giao dịch giá trị nhỏ trên production. API reference chỉ liệt kê production (`https://api-merchant.payos.vn`). Một bài giới thiệu Payment API lại nói có sandbox. P01 lấy tài liệu kỹ thuật và endpoint được công bố làm căn cứ lập kế hoạch. Có thể dùng payload giả lập để kiểm tra logic nội bộ, còn kiểm thử đầu cuối với tiền thật cần phê duyệt riêng. [Môi trường test payOS](https://payos.vn/docs/moi-truong-test/) · [payOS API](https://payos.vn/docs/api/) · [FAQ trong bài giới thiệu Payment API](https://payos.vn/payment-api-thanh-toan-online-cho-doanh-nghiep/)
- **Chữ ký webhook.** Tính HMAC-SHA256 trên đối tượng `data` đã chuẩn hóa thành các cặp `key=value` xếp theo tên trường, dùng `Checksum Key` của kênh để đối chiếu với `signature`. Node SDK có `webhooks.verify()`. Khi đăng ký hoặc cập nhật endpoint qua `confirm-webhook`, payOS gửi payload mẫu để kiểm tra endpoint. Chỉ ghi nhận thanh toán sau khi kiểm tra chữ ký, ghép đúng đơn/link và đối chiếu trạng thái, số tiền, đơn vị tiền. HTTP `2xx` xác nhận đã tiếp nhận webhook sau khi ghi nhận an toàn. [Kiểm tra chữ ký](https://payos.vn/docs/tich-hop-webhook/kiem-tra-du-lieu-voi-signature/) · [NodeJS SDK](https://payos.vn/docs/sdks/back-end/node/) · [payOS API](https://payos.vn/docs/api/) · [Hướng dẫn webhook](https://payos.vn/webhook-la-gi/)
- **Thanh toán thiếu, thừa hoặc chia nhiều lần.** FAQ nêu riêng cho VietQR Pro rằng chuyển sai số tiền có thể bị ngân hàng từ chối, hoặc được hoàn lại nếu đã chuyển thành công và đơn vẫn chưa được xác nhận. API tra cứu `GET /v2/payment-requests/{id}` cung cấp `amount`, `amountPaid`, `amountRemaining`, `status` và `transactions`. Các trường này hỗ trợ đối soát. Khả năng gom nhiều lần chuyển cho một đơn cần được xác nhận theo phương thức liên kết. Với Quiz App, chuyển khoản thiếu, thừa hoặc chưa khớp đơn cần đối soát trước khi cấp quyền. [FAQ về chuyển sai số tiền](https://payos.vn/docs/cau-hoi-thuong-gap/) · [payOS API](https://payos.vn/docs/api/) · [Hướng dẫn webhook](https://payos.vn/webhook-la-gi/)
- **Webhook trễ hoặc trùng.** payOS mô tả khả năng sự kiện đến nhiều lần, chậm hoặc bị bỏ lỡ và cho biết có cơ chế gửi lại khi webhook lỗi. Các nguồn đã kiểm tra chưa nêu lịch gửi lại, số lần tối đa hay thứ tự giao nhận được bảo đảm. Khi tích hợp, xử lý lặp và xử lý đồng thời phải dẫn đến cấp quyền tối đa một lần cho mỗi đơn. Dùng `reference` cùng định danh đơn hoặc link để nhận diện giao dịch, lưu trạng thái xử lý và dùng API tra cứu để đối soát. Phân biệt webhook đến muộn của giao dịch đã ghi nhận đúng hạn với khoản tiền phát sinh sau khi link hết hạn hoặc đã hủy. Trường hợp sau cần đối soát trước khi cấp quyền và xác minh cách ngân hàng xử lý khoản tiền. [Hướng dẫn webhook](https://payos.vn/webhook-la-gi/) · [Giải pháp cho Developer](https://payos.vn/solutions/giai-phap-thanh-toan-danh-cho-developer/) · [payOS API](https://payos.vn/docs/api/)

## Thông tin còn phụ thuộc tài khoản hoặc kênh thu

- Loại tổ chức đứng tên nhận tiền, kết quả KYC, ngân hàng và phương thức liên kết thực sự khả dụng, hồ sơ VA cần thiết, trạng thái kích hoạt và thời gian xử lý thực tế. [Xác thực tổ chức](https://payos.vn/docs/huong-dan-su-dung/xac-thuc-to-chuc/) · [Quy trình thiết lập](https://payos.vn/3-phut-hieu-ro-ve-payos/)
- Gói và ưu đãi áp dụng, hạn mức còn lại, thời điểm hết hạn, phí và thuế áp dụng, hạn mức giao dịch của ngân hàng và điều kiện sau khi hết ưu đãi. Bảng giá công khai là mốc tham khảo. [Tổng quan gói dịch vụ](https://payos.vn/3-phut-hieu-ro-ve-payos/)
- Hành vi thực tế trên kênh đã chọn khi chuyển thiếu/thừa, chuyển nhiều lần, chuyển sau khi link hết hạn hoặc đã hủy, và khi webhook đến trễ, trùng hoặc bị gián đoạn. [FAQ tích hợp](https://payos.vn/docs/cau-hoi-thuong-gap/) · [Hướng dẫn webhook](https://payos.vn/webhook-la-gi/)

Chỉ xem xét chuyển CTA beta sang thanh toán sau khi đã xác nhận tài khoản và chi phí áp dụng, đồng thời có kết quả kiểm thử cho luồng thanh toán đủ tiền, hủy hoặc hết hạn, webhook không hợp lệ, webhook trễ/trùng và luồng đối soát chênh lệch.
