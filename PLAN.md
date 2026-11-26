# PLAN.md — KẾ HOẠCH VÀ NGUYÊN TẮC BẤT BIẾN
## Dự án: Bản Đồ Ưu Thế (quiz ưu thế cá nhân + nghề tay trái, bán báo cáo)

> File này là nguồn sự thật số 1 về định hướng. Mọi AI (Codex, Antigravity/Gemini, Claude/free-claude-code, Muse) PHẢI đọc file này trước khi làm bất kỳ việc gì trong dự án. Nếu tài liệu khác mâu thuẫn với file này, file này thắng.
> Chủ dự án: Batina. Điều phối chiến lược + audit: Muse.
> Bản live hiện tại: https://ban-do-uu-the.lamhousespa.workers.dev
> Cập nhật: 2026-11-26

---

## 1. Sản phẩm là gì, bán cho ai

- Sản phẩm: bài test online trên điện thoại (H5) khám phá ưu thế cá nhân và gợi ý nghề tay trái tại Việt Nam.
- Phễu hiện tại: 5 câu miễn phí → màn teaser (kết quả sơ bộ + phần sâu bị khóa/mờ) → trả 19.000đ → làm tiếp 19 câu Pro → báo cáo đầy đủ (bản đồ 6 chiều, 3 ưu thế, 2 điểm mù, Top 3 nghề tay trái) → thẻ ảnh kết quả 9:16.
- Khách mục tiêu: người trẻ Việt Nam (học sinh cuối cấp, sinh viên, người đi làm dưới ~30 tuổi) đang băn khoăn về điểm mạnh, nghề nghiệp, nghề tay trái.
- Kênh bán: nội dung ngắn tự nhiên trên TikTok (chính) + Threads (phụ) + Facebook Reels (đăng lại). Hiện tại: xây kênh từ số 0, chưa có follower.
- Hạ tầng: Cloudflare Workers + D1, thanh toán payOS (VietQR) — đang ở chế độ mô phỏng, CHƯA thu tiền thật.

## 2. Mô hình kiếm tiền đã chốt

1. Bán ở **đỉnh tò mò**: ngay khi người dùng vừa làm xong phần miễn phí và thấy teaser. Không bán ở cuối trang sau khi đã đọc hết nội dung miễn phí.
2. Không bắt đăng ký/điền thông tin trước khi thấy kết quả. Chỉ khi thanh toán mới cần thông tin.
3. Thanh toán phải nhanh kiểu Việt Nam: quét QR MoMo/ZaloPay/ngân hàng qua payOS, có kết quả/mở khóa ngay sau khi thanh toán thành công. Mỗi đơn hàng có mã riêng, quyền Pro phải khôi phục được theo mã đơn (không chỉ lưu trong trình duyệt).
4. **Thẻ share phải xuất hiện TRƯỚC paywall**: người dùng chưa trả tiền vẫn tải/chia sẻ được thẻ kết quả sơ bộ (có tên kiểu người + QR dẫn về test). Đây là vòng viral miễn phí quan trọng nhất.
5. Luôn có **tầng bán thứ hai**: trong báo cáo phải có kế hoạch hành động 30 ngày và khối combo/upsell (ví dụ combo 3 test giá 79.000–99.000đ). Doanh thu chính về dài hạn nằm ở tầng này, không chỉ ở đơn 19.000đ đầu tiên.
6. Kỳ vọng tỉ lệ chuyển đổi phải thực tế: freemium → trả phí thường chỉ 1–5%. Không đặt mục tiêu kiểu 10–20%, không "làm đẹp" số liệu khi báo cáo.
7. Giá vào hiện tại: 19.000đ. Không tự ý đổi giá; đổi giá là quyết định của Batina, mỗi lần chỉ đổi MỘT biến số để còn đo được tác dụng.

## 3. NGUYÊN TẮC NỘI DUNG VÀ KHOA HỌC (bất biến — vi phạm là dừng việc, báo lại Batina)

1. **Không bịa số liệu.** Cấm tuyệt đối trong sản phẩm và báo cáo:
   - Tỉ lệ "độ hiếm" kiểu "Nhóm 12% người..." khi chưa có dữ liệu người dùng thật để tính.
   - Phần trăm "phù hợp nghề" bị bơm sàn (ví dụ nghề nào cũng ≥68%, top 1 luôn 98%).
   - Khoảng thu nhập nghề ("12–30 triệu/tháng") khi không có nguồn. Nếu muốn nhắc thu nhập: ghi "tham khảo thị trường, không cam kết" kèm nguồn, hoặc bỏ hẳn.
   - Điểm phần trăm bị đặt sàn giả (ví dụ chiều yếu nhất không bao giờ dưới 28%) mà không ghi rõ cách tính.
2. **Không treo đầu dê khoa học.** 6 chiều hiện tại (Sáng tạo, Logic, Giao tiếp, Nội tâm, Thực thi, Trực giác) là khung tự xây cho mục đích khám phá — KHÔNG được gọi là "thuyết đa trí thông minh của Gardner", KHÔNG dùng từ "chuẩn hoá", "đã được khoa học chứng minh" cho khung này. Cách gọi trung thực được phép: "6 thiên hướng ưu thế / năng lực kiếm tiền", "bài khám phá phi chẩn đoán".
   - Hướng nâng cấp đã thống nhất: khi xây lại nền, ưu tiên **Big Five (lấy bộ câu từ IPIP — public domain, được dùng thương mại)** cho tính cách và **Holland/RIASEC** cho sở thích nghề. MBTI/Enneagram/DISC chỉ dùng làm nội dung kéo traffic, ghi rõ là khám phá.
3. **Không chẩn đoán.** Không phán về tâm lý/y tế, không gán nhãn cố định về con người (đặc biệt các chủ đề nhạy cảm như xu hướng tính dục — không làm sản phẩm bán "kết quả xác định" cho chủ đề này). Mọi báo cáo phải có disclaimer: kết quả là khám phá xu hướng cá nhân dựa trên tự báo, không phải đánh giá chẩn đoán hay bài kiểm tra chuẩn hoá, không dự đoán thu nhập.
4. **Teaser không được mâu thuẫn với kết quả cuối.** Ở teaser (sau 5 câu) chỉ hiện trục tín hiệu dẫn đầu dạng sơ bộ, KHÔNG gán danh xưng kiểu người + độ hiếm dứt khoát, vì làm đủ 24 câu kết quả có thể đổi.
5. **Chuẩn viết câu hỏi test:**
   - Hỏi tình huống đời thường cụ thể, không hỏi lý thuyết/tự đánh giá trực tiếp ("Bạn có giỏi X không?" là câu hỏi cấm).
   - Câu hỏi ≤ ~25 từ, mỗi đáp án ≤ ~15 từ, đọc thoải mái trên điện thoại.
   - Mỗi câu 4 đáp án, mỗi đáp án chấm cho một chiều khác nhau, **thứ tự chiều phải trộn** giữa các câu (đáp án A không được luôn thuộc cùng một chiều).
   - Không đáp án nào nghe "ngầu"/đúng đắn hơn đáp án nào; không có đáp án đúng/sai.
   - Không giả định sẵn người làm đang kinh doanh online/muốn bán hàng. Câu hỏi phải đúng với cả người không kinh doanh.
   - Trộn 3 dạng câu: hồi tưởng, lựa chọn tình huống, phản ứng tự nhiên.
   - Cân bằng điểm phụ giữa các chiều (không để một chiều nhận điểm phụ nhiều gấp ~3 lần chiều khác như bản hiện tại).
6. **Cấu trúc báo cáo trả phí (đủ 7 phần, thiếu là chưa xong):** (1) Thẻ kết quả có tên kiểu người + 1 câu tóm tắt ngắn để share; (2) Giải nghĩa Top 2 ưu thế với biểu hiện đời sống cụ thể; (3) Top 3 nghề/công việc tay trái gợi ý kèm bước bắt đầu trong tuần 1; (4) Kế hoạch hành động 30 ngày; (5) Điểm yếu đi kèm + cách né; (6) Chiều yếu nhất + gợi ý cải thiện nhẹ nhàng; (7) Câu kết + gợi ý test/combo tiếp theo.
   - Mỗi chiều phải có sẵn 3 bản giải nghĩa: mức cao / trung bình / thấp. Viết cụ thể, tránh sáo rỗng ("bạn là người tài năng" là câu cấm). Không phán số phận, không cam kết kết quả tài chính.

## 4. Nguyên tắc kỹ thuật và quy trình

1. **Một repo GitHub duy nhất là nguồn sự thật** cho code. Cấm làm việc trên các bản zip trôi nổi. Mọi thay đổi qua branch + pull request.
2. **Một việc = một git worktree = một branch = một agent.** Không hai agent sửa cùng một file cùng lúc. Đặt tên branch: `codex/<viec>`, `gemini/<viec>`, `claude-local/<viec>`.
3. Phân công mặc định:
   - **Codex**: backend, payOS/webhook, logic chấm điểm, test tự động, sửa lỗi Worker/D1. (Việc "sai là mất tiền/đúng-sai rõ ràng".)
   - **Antigravity/Gemini**: frontend, giao diện, trang kết quả, thẻ ảnh, landing page; Gemini kiêm phân tích media đối thủ. (Việc "cần mắt nhìn + tốc độ".)
   - **free-claude-code**: CHỈ việc số lượng lớn, rủi ro thấp (sinh biến thể hook/caption, boilerplate, format dữ liệu, dịch nháp). CẤM: đụng code thanh toán, nhận secrets/API key thật, tự merge. Mọi output của nó phải được Codex hoặc Muse review trước khi dùng.
   - **Muse (điều phối)**: giữ kế hoạch + bộ nhớ, viết brief/prompt, audit chéo output của các agent khác, viết nội dung test/báo cáo, theo dõi số liệu phễu và quảng cáo.
   - **Batina**: duyệt merge PR, duyệt publish nội dung, duyệt mọi việc liên quan tiền và tài khoản. Không AI nào tự làm thay 3 việc này.
4. **Review chéo khác hãng bắt buộc:** code của Codex do Antigravity/Gemini hoặc Muse review và ngược lại. Không agent nào tự review sản phẩm của chính mình để kết luận "xong".
5. **Secrets**: khóa payOS (Client ID, API Key, Checksum Key) và mọi API key chỉ đặt trong Cloudflare Secrets/kho bảo mật. Không ghi vào repo, không dán vào chat thường, không đưa cho free-claude-code.
6. Trước khi kết luận "đã lên production/sẵn sàng bán": phải tự làm thử trọn luồng trên bản live (làm test từ đầu, qua paywall, xem báo cáo, xuất thẻ) và báo cáo đúng trạng thái thật — đang mô phỏng thì nói là mô phỏng. Cấm báo cáo hoàn thành quá một bậc.
7. Ưu tiên nguồn lực: **20% code — 80% nội dung test, xây kênh, kiểm định người dùng.** Không build test thứ hai khi test đầu chưa qua kiểm định. Không chạy quảng cáo khi chưa có nội dung tự nhiên đạt tín hiệu (≥3 video trên 10k view tự nhiên, comment có người xin link test).

## 5. Cổng kiểm định (go/no-go) — không qua thì không sang giai đoạn sau

Kiểm định kín với 25–30 người thật, đạt TẤT CẢ mới mở bán công khai:
- Tỉ lệ làm hết bài test ≥ 70% (rớt nhiều ở câu nào thì sửa câu đó trước).
- Điểm "đúng mình" người dùng tự chấm: trung bình ≥ 4/5.
- ≥ 30% người test nói muốn chia sẻ kết quả cho bạn bè.
- ≥ 30% gật đầu khi hỏi "báo cáo đầy đủ thế này, bạn trả 19.000–29.000đ không?"

Đo phễu theo tầng, mỗi tầng một con số: View → Bấm link → Bắt đầu test → Làm xong phần free → Thấy paywall → Trả tiền → Mua combo. Tầng nào rớt mạnh nhất thì sửa tầng đó; mỗi lần chỉ sửa MỘT biến số.

## 6. Quyết định đã chốt (ghi thêm dòng mới khi có quyết định mới, không xóa dòng cũ)

- 2026-11-26: Sản phẩm đầu tiên giữ nguyên "Bản Đồ Ưu Thế" (ưu thế + nghề tay trái) — không đổi đề tài. Đề tài xu hướng tính dục: không làm sản phẩm đầu tiên, không bán dạng chẩn đoán; nếu dùng sau này chỉ ở dạng nội dung khám phá phong cách yêu/gắn bó, 18+, ẩn danh.
- 2026-11-26: Giá vào giữ 19.000đ; combo mục tiêu 79.000–99.000đ (chưa bật, làm ở Sprint 1–3).
- 2026-11-26: Kiến trúc điều phối: Batina = CEO duyệt cuối; Muse = điều phối/audit/bộ nhớ; Orca = phòng điều hành local chạy Codex (backend), Antigravity (frontend), free-claude-code (bulk) theo worktree riêng.
- 2026-11-26: P0 trước khi bật payOS thật: (1) đồng bộ 1 repo khớp bản live; (2) bỏ/hạ tông số liệu bịa (độ hiếm, % phù hợp, thu nhập nghề) và bỏ chữ "chuẩn hoá"; (3) thêm disclaimer ở teaser + trang chủ; (4) sửa teaser không gán danh xưng sớm; (5) thêm thẻ share trước paywall.
- [CHƯA CHỐT — cần Batina quyết ở Sprint 0] Nền nội dung: giữ 6 chiều tự xây nhưng gọi trung thực là "6 thiên hướng ưu thế", HAY xây lại theo RIASEC (+ Big Five rút gọn từ IPIP)? Chưa quyết thì mọi việc viết lại câu hỏi/báo cáo phải chờ.

## 7. Ngoài phạm vi (không làm ở giai đoạn này)

- Không build app native, không làm thêm test thứ hai, không làm hệ thống affiliate/đa cấp.
- Không tự động đăng bài hàng loạt bằng bot lên TikTok/Threads (rủi ro khóa kênh). Tự động hóa khâu SẢN XUẤT nội dung, đăng và duyệt thì con người làm.
- Không mua thêm công cụ AI mới cho tới khi có doanh thu tháng đầu tiên.

---

## 7. Tài liệu chuẩn kèm theo (bắt buộc đọc cùng file này)

- `BO-TIEU-CHI.md` — Bộ tiêu chí chuẩn cho bài test (Mục B), chấm điểm & đánh giá (Mục C), phễu & gợi ý dịch vụ kế tiếp (Mục D), và checklist duyệt xuất bản (Mục E). Mọi nội dung test/báo cáo/phễu làm mới phải đạt bộ này; mâu thuẫn thì dừng và báo Batina.
- `QUY-TRINH-NGUON-TEST.md` — Quy trình 7 bước khai thác nguồn test uy tín (phân tầng quyền khai thác: IPIP/RIASEC dùng trực tiếp — 16Personalities/Truity/MBTI chỉ học cấu trúc — nội dung viral chỉ học marketing; nguyên tắc 2 lớp: lớp đo trung thành với nguồn, drama chỉ ở lớp vỏ; hiệu chuẩn bắt buộc trước khi triển khai). Mọi test mới phải đi qua đủ 7 bước này.
- `CHECKLIST-HANG-NGAY.md` — Checklist làm việc mỗi ngày của Batina + các agent.
- `MUSE-TRONG-ORCA.md` — Cách Muse (điều phối) phối hợp với các agent trong Orca qua repo: Muse không chạy trong Orca; điều phối đi qua các file luật trong repo, prompt copy-paste và audit chéo trong chat điều phối.
- Bản code tham chiếu đã sửa P0: `app-p0-fixed` (do Muse sửa từ bản zip, build + kiểm tra type đều pass ngày 26/11/2026) — Antigravity đối chiếu bản này khi áp P0 lên live, Codex đối chiếu khi sửa logic chấm điểm.
