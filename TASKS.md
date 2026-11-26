# TASKS.md — BẢNG VIỆC DỰ ÁN BẢN ĐỒ ƯU THẾ

> Quy ước: Mỗi việc có mã (S<sprint>-<số>), chủ việc, prompt tương ứng trong `PROMPTS.md`, và trạng thái. Trạng thái chỉ dùng: `Chưa làm` / `Đang làm` / `Đã có nháp` (chỉ free-claude-code) / `Chờ review` / `Chờ Batina quyết` / `Đã merge` / `Đã xong`.
> Chỉ Batina mới chuyển trạng thái sang `Đã merge` / `Đã xong`. Agent chỉ được ghi đến `Chờ review`.
> Định hướng và luật: xem `PLAN.md`. Không nhận việc ngoài bảng này.

---

## SPRINT 0 — Dọn nhà & chốt nền (Ngày 1–2)

| Mã | Việc | Chủ việc | Prompt | Trạng thái |
|---|---|---|---|---|
| S0-01 | Đẩy đúng bản code đang chạy live lên repo GitHub duy nhất, gắn tag `live-v1`, liệt kê chênh lệch giữa bản live và các bản zip/bản cũ từng giao (file nào khác, câu hỏi nào khác, backend có gì) | Antigravity | A1 | Chưa làm |
| S0-02 | Kiểm tra đối chiếu repo vừa đẩy với bản live: tự làm trọn luồng trên live và trong repo (5 câu free → teaser → mô phỏng thanh toán → 19 câu Pro → báo cáo → xuất thẻ), báo cáo điểm nào khớp/không khớp | Codex | C1 | Chưa làm |
| S0-03 | Đưa bộ file điều phối (PLAN, TASKS, AGENTS, GEMINI, CLAUDE, ORCA) vào gốc repo, commit `chore: bo dieu phoi du an` | Batina (hoặc Antigravity theo lệnh Batina) | A1 (phần cuối) | Chưa làm |
| S0-04 | **Quyết định nền nội dung:** giữ 6 chiều tự xây (gọi trung thực "6 thiên hướng ưu thế") hay xây lại theo RIASEC + Big Five rút gọn từ IPIP. Ghi quyết định vào PLAN.md mục 6 | Batina quyết, Muse tư vấn | M1 | Chờ Batina quyết |
| S0-05 | Đăng ký tài khoản payOS, lấy 3 khóa (Client ID, API Key, Checksum Key), lưu vào nơi an toàn (không gửi qua chat thường, không đưa free-claude-code) | Batina | — (việc người thật) | Chưa làm |

## SPRINT 1 — Sửa P0, bật thu tiền thật (Ngày 3–7)

| Mã | Việc | Chủ việc | Prompt | Trạng thái |
|---|---|---|---|---|
| S1-01 | Bật payOS thật: thay chế độ mô phỏng bằng webhook thật có xác thực chữ ký HMAC, đối soát tự động, quyền Pro gắn mã đơn và khôi phục được khi đổi thiết bị. Secrets chỉ đặt trong Cloudflare Secrets | Codex | C2 | Chưa làm |
| S1-02 (đã có bản tham chiếu của Muse trong app-p0-fixed: bỏ sàn điểm, bỏ % độ hiếm, % phù hợp → thang mô tả — chờ áp lên live & viết test biên) | Làm sạch số liệu trong logic chấm điểm & nội dung báo cáo: bỏ sàn điểm giả, bỏ % độ hiếm bịa, % phù hợp nghề chuyển sang thang mô tả (Rất hợp/Khá hợp/Có thể thử), bỏ hoặc ghi nguồn + "không cam kết" cho thu nhập nghề. Viết test cho các trường hợp biên (toàn A, toàn D, hòa điểm) | Codex (code) + Muse (nội dung chữ) | C3 + M2 | Chưa làm |
| S1-03 (đã có bản tham chiếu của Muse trong app-p0-fixed — chờ áp lên live) | Sửa teaser: chỉ hiện trục tín hiệu dẫn đầu dạng sơ bộ, bỏ gán danh xưng + % độ hiếm dứt khoát; thêm disclaimer phi chẩn đoán ở chân trang chủ + màn teaser | Antigravity | A2 | Chưa làm |
| S1-04 (đã có bản tham chiếu dạng nút sao-chép-chia-sẻ ở teaser trong app-p0-fixed; bản thẻ ảnh 9:16 sơ bộ vẫn cần Antigravity làm trên live) | Thêm thẻ share TRƯỚC paywall: ở teaser, người chưa trả tiền tải/chia sẻ được thẻ sơ bộ 9:16 (tên kiểu người sơ bộ + QR về trang test), nút share ngang hàng nút mở khóa | Antigravity | A3 | Chưa làm |
| S1-05 | Thêm vào báo cáo Pro: (a) kế hoạch hành động 30 ngày theo nghề gợi ý top 1; (b) khối combo/upsell (combo 3 test 79.000–99.000đ — hiển thị dạng "sắp mở bán" nếu combo chưa có thật, không thu tiền cho thứ chưa tồn tại) | Antigravity (giao diện) + Muse (nội dung) | A4 + M3 | Chưa làm |
| S1-06 | Viết lại/rà soát toàn bộ chữ trong sản phẩm theo PLAN.md mục 3: bỏ "chuẩn hoá", "đa trí thông minh", khẳng định quá mức; rút ngắn đáp án >15 từ; liệt kê câu hỏi giả định người làm đang kinh doanh online để sửa | Muse | M2 | Chưa làm |
| S1-07 | Sinh kho nội dung cho Sprint 2: 100 biến thể hook video + 30 ý tưởng nội dung (file nháp .md, chưa dùng ngay) | free-claude-code | F1 | Chưa làm |
| S1-08 | Review chéo Sprint 1: Codex review PR frontend (S1-03, S1-04, S1-05); Antigravity hoặc Muse review PR backend (S1-01, S1-02). Batina merge + deploy thử + tự làm trọn luồng trên điện thoại | Codex / Antigravity / Muse / Batina | R1, R2 | Chưa làm |

## SPRINT 2 — Kiểm định kín + khởi động kênh từ số 0 (Ngày 8–14)

| Mã | Việc | Chủ việc | Prompt | Trạng thái |
|---|---|---|---|---|
| S2-01 | Lập bộ kit kiểm định: link test, mẫu tin nhắn mời 25–30 người (bạn bè + thành viên group MBTI/hướng nghiệp/phát triển bản thân), form thu feedback 5 chỉ số (làm hết bài? điểm "đúng mình" /5, muốn share không, trả 19–29k không, câu nào không giống mình) | Muse | M4 | Chưa làm |
| S2-02 | Mời và đôn đốc đủ 25–30 người làm test kín, thu đủ feedback. Không mở bán công khai trong giai đoạn này | Batina | — | Chưa làm |
| S2-03 | Tổng hợp kết quả kiểm định theo cổng go/no-go trong PLAN.md mục 5, chỉ ra câu hỏi/báo cáo phải sửa, đề xuất 1 thay đổi duy nhất ưu tiên cao nhất | Muse | M5 | Chưa làm |
| S2-04 | Lập kênh TikTok + Threads theo định vị đã chốt (tên chứa từ khóa trắc nghiệm/test, bio 1 dòng + link test), ảnh/nhận diện tối thiểu bằng mẫu thẻ kết quả của sản phẩm | Batina + Antigravity (media nháp) | A5 | Chưa làm |
| S2-05 | Sản xuất lô video đầu tiên: chọn 10 hook tốt nhất từ kho S1-07, viết kịch bản 30–45 giây theo mẫu (hook 3 giây → làm thử 3 câu trong video → giấu kết quả → kêu gọi comment đáp án), sinh media bằng Flow/repos ảnh-video, ghép mẫu cố định. Mục tiêu ≤15 phút tay người/video | Gemini (kịch bản/media) + Batina (duyệt) | G1, G2 | Chưa làm |
| S2-06 | Đăng 2 video/ngày từ ngày đầu Sprint 2 (TikTok chính, Threads bản chữ, Reels đăng lại), ghim comment chứa link test, trả lời mọi comment xin link trong 1 giờ đầu | Batina | — | Chưa làm |

## SPRINT 3 — Bán thật + tối ưu phễu (Ngày 15–21)

| Mã | Việc | Chủ việc | Prompt | Trạng thái |
|---|---|---|---|---|
| S3-01 | Mở bán công khai (chỉ khi Sprint 2 đạt cổng go/no-go): kiểm tra lần cuối luồng tiền thật bằng 1 đơn thử nhỏ của chính Batina, xác nhận mở khóa + khôi phục quyền Pro trên thiết bị khác | Batina + Codex hỗ trợ | C4 | Chưa làm |
| S3-02 | Theo dõi phễu theo tầng mỗi 2 ngày (View → Bấm link → Bắt đầu → Xong free → Thấy paywall → Trả tiền → Combo), báo cáo tầng rớt mạnh nhất + đề xuất đúng 1 thay đổi | Muse | M6 | Chưa làm |
| S3-03 | Duy trì đăng 2 video/ngày; mỗi tuần chỉ thử nghiệm 1 biến số mới (hook / teaser / giá / thẻ share), ghi kết quả vào bảng theo dõi | Batina + Muse | M6 | Chưa làm |
| S3-04 | Chỉ khi có video tự nhiên ≥50k view: chuẩn bị phương án chạy quảng cáo khuếch đại video đó. Mọi thay đổi ngân sách/ads phải có Batina duyệt trước, không ngoại lệ | Muse (chuẩn bị) + Batina (duyệt) | M7 | Chưa làm |
| S3-05 | Tổng kết 21 ngày: doanh thu, tỉ lệ chuyển đổi từng tầng, quyết định nhân bản test thứ hai (theo thứ tự: Nghề phù hợp → Nghề tay trái sâu → Phong cách học tập → Phong cách yêu/gắn bó) hay tiếp tục sửa test đầu | Muse + Batina | M5 | Chưa làm |

---

## Hàng chờ / chưa xếp lịch (không tự ý làm)

- Xây lại toàn bộ câu hỏi + báo cáo theo RIASEC/Big Five-IPIP (chờ quyết định S0-04).
- Test thứ hai và combo 3 test thật (chờ qua cổng kiểm định Sprint 2).
- Chủ đề phong cách yêu/gắn bó dạng khám phá (sau khi kênh có traffic ổn định; tuân thủ PLAN.md mục 6 về chủ đề nhạy cảm).
- Tự động hoá đăng bài (ngoài phạm vi — xem PLAN.md mục 7).
