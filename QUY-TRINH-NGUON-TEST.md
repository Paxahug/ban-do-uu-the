# QUY TRÌNH KHAI THÁC NGUỒN TEST UY TÍN — TỪ NGUỒN GỐC ĐẾN SẢN PHẨM CỦA MÌNH

Phiên bản 1.0 — 26/11/2026. Văn bản này quy định cách dự án "Bản Đồ Ưu Thế" khai thác các nguồn test uy tín để tạo ra bài test của riêng mình. Nó là tài liệu đồng hành với `BO-TIEU-CHI.md`: bộ tiêu chí nói "sản phẩm phải đạt chuẩn gì", tài liệu này nói "làm theo trình tự nào để đạt chuẩn đó". Mọi AI và mọi người làm nội dung test đều theo quy trình này. Mâu thuẫn giữa hai tài liệu thì dừng và báo Batina.

---

## 0. NGUYÊN TẮC LỚN NHẤT: HAI LỚP TÁCH BIỆT

Mỗi bài test gồm 2 lớp, luật cho hai lớp ngược nhau:

| | Lớp ĐO | Lớp VỎ |
|---|---|---|
| Gồm | Khung chiều đo, định nghĩa chiều, câu hỏi, đáp án, khoá chấm điểm, công thức điểm | Tên test, tên danh xưng kết quả, hook nội dung, kịch bản teaser, giọng văn diễn giải báo cáo, hình ảnh/thẻ share, cách chia free/paid |
| Luật | **Trung thành tối đa với nguồn gốc.** Không sáng tác chiều đo mới, không thêm "drama"/yếu tố dẫn dắt vào câu hỏi, không chỉnh khoá chấm cho kết quả "đẹp" | **Sáng tạo tối đa.** Đây là nơi tạo sự khác biệt (unique) của sản phẩm: tên gọi, câu chuyện, giọng văn, hình ảnh đều phải là của mình |
| Vì sao | Drama trong câu hỏi = đáp án bị dẫn dắt, người làm trả lời theo cái nghe hay → điểm số thành rác → báo cáo sai → khách mất niềm tin | Đối thủ thắng nhau ở lớp vỏ (16Personalities thắng bằng tên danh xưng + hình minh hoạ + giọng văn, không phải bằng độ chính xác đo lường) |

Hệ quả thực hành: "hấp dẫn, drama, gây tò mò" chỉ được đưa vào lớp vỏ và vào phần diễn giải bám dữ kiện (xem Bước 4). Đưa vào lớp đo là lỗi nghiêm trọng, test phải làm lại.

---

## 1. PHÂN TẦNG NGUỒN — QUYỀN KHAI THÁC KHÁC NHAU

Trước khi dùng bất kỳ nguồn nào, phải xếp nó vào đúng 1 trong 3 tầng. Nhầm tầng = rủi ro bản quyền/thương hiệu hoặc rủi ro khoa học.

### Tầng 1 — Khai thác trực tiếp (được lấy câu hỏi/khung về dùng, kể cả thương mại)
- **IPIP (International Personality Item Pool — ipip.ori.org):** ngân hàng 3.000+ câu hỏi tính cách, public domain. Được sao chép, dịch, rút gọn, dùng thương mại không cần xin phép. Có sẵn: bộ Big Five 50 câu (10 câu/chiều), Mini-IPIP 20 câu, IPIP-NEO 120/300 câu cho bản sâu, kèm khoá chấm công khai. → **Nguồn chính cho mọi test tính cách của dự án.**
- **RIASEC / Holland qua O*NET Interest Profiler (Bộ Lao động Mỹ):** tài nguyên công. Khung 6 nhóm sở thích nghề (R-I-A-S-E-C) + danh sách nghề theo nhóm. → **Nguồn chính cho mọi test nghề nghiệp/nghề tay trái**, phần danh sách nghề phải đối chiếu lại sang thị trường Việt Nam (Bước 3).
- Các bộ câu public domain / giấy phép mở khác: chỉ vào Tầng 1 khi đã kiểm tra và ghi rõ giấy phép trong Hồ sơ nguồn (Bước 0 của quy trình). Chưa kiểm tra giấy phép = mặc định Tầng 2.

### Tầng 2 — Học cấu trúc, CẤM copy câu chữ và thương hiệu
- **16Personalities:** học cách đặt tên danh xưng, minh hoạ nhân vật cho từng kiểu người, cấu trúc trang kết quả, cách chia nội dung free/premium. Không copy văn bản, hình ảnh, tên gọi kiểu người của họ.
- **Truity:** học mô hình thư viện nhiều test trên một hệ thống, cách đóng gói báo cáo trả phí, cách viết phần gợi ý nghề trong báo cáo. Không copy câu hỏi/báo cáo.
- **MBTI chính thức (The Myers-Briggs Company):** câu hỏi và báo cáo có bản quyền, "MBTI" là thương hiệu đã đăng ký. Chỉ tham khảo khái niệm; không dùng câu hỏi của họ, không quảng cáo sản phẩm của mình là "test MBTI".
- **IDRlabs / Open-Source Psychometrics Project:** học ý tưởng đề tài và cách họ dẫn nguồn học thuật cho từng test. Từng test cụ thể phải kiểm tra giấy phép/nguồn gốc riêng trước khi lấy bất cứ thứ gì về (mặc định vẫn là Tầng 2).

### Tầng 3 — Học marketing thuần tuý, KHÔNG dùng làm nền khoa học
- Note Tiểu Hồng Thư (Xiaohongshu), video TikTok/Threads viral về trắc nghiệm, nội dung thần số học/chiêm tinh/sinh trắc dạng giải trí.
- Khai thác: công thức hook, góc nội dung, cách viết cho người đọc thấy "đúng mình", nhịp đăng bài. Tuyệt đối không trích làm cơ sở khoa học, không copy khẳng định của họ vào sản phẩm.

---

## 2. QUY TRÌNH 7 BƯỚC — MỌI TEST MỚI ĐỀU ĐI QUA ĐỦ 7 BƯỚC

### Bước 0 — Xây Hồ sơ nguồn (làm 1 lần cho mỗi khung, dùng mãi)
Với mỗi khung định dùng (Big Five-IPIP, RIASEC, sau này: kiểu gắn bó/ECR, VIA Strengths...) lập 1 file hồ sơ trong thư mục dự án, gồm:
- Khung đo những chiều nào, định nghĩa gốc từng chiều.
- Câu hỏi gốc + khoá chấm nằm ở đâu (link/file), phiên bản nào.
- Giấy phép khai thác: thuộc tầng nào ở Mục 1, dẫn chứng giấy phép (ví dụ trang public domain của IPIP).
- Bằng chứng độ tin cậy/hiệu lực: mạnh ở đâu, bị phê phán ở đâu (ví dụ: đa trí tuệ Gardner bằng chứng yếu → chỉ dùng Tầng 3/tên gọi khám phá; MBTI phổ biến nhưng dự đoán yếu hơn Big Five → chỉ dùng làm nội dung kéo traffic).
- Ghi chú bản địa hoá: khái niệm nào khó dịch, nghề nào trong danh sách gốc không tồn tại ở Việt Nam.

Chưa có Hồ sơ nguồn → không bắt đầu làm test từ khung đó.

### Bước 1 — Chọn đề tài theo mục tiêu giai đoạn
Đề tài phải qua đủ 4 cửa của BO-TIEU-CHI Mục B1: tò mò cao; share được công khai; có bước tiếp theo tự nhiên trong chuỗi sản phẩm (Ưu thế → Nghề phù hợp → Nghề tay trái → Phong cách học tập → Phong cách yêu/gắn bó); có bằng chứng cầu (≥3 nội dung của người khác >50k view hoặc comment có người xin link test — lưu bằng chứng vào thư mục dự án).
Ưu tiên theo giai đoạn:
- Chưa có kênh/traffic: ưu tiên đề tài share được + tò mò rộng.
- Đã có khách mua test đầu: ưu tiên đề tài nối combo được với test đã bán.
- Đề tài nhạy cảm (xu hướng tính dục...): không làm sản phẩm bán kết quả chẩn đoán; chỉ ở dạng nội dung khám phá phong cách yêu/gắn bó, 18+, ẩn danh, theo quyết định đã chốt trong PLAN.md.

### Bước 2 — Dựng bản thiết kế đo (blueprint) TRƯỚC khi viết câu hỏi
Văn bản blueprint của từng test bắt buộc có:
- Danh sách chiều đo (5–6 chiều theo BO-TIEU-CHI B2), định nghĩa 1 câu/chiều bằng ngôn ngữ đời thường, không trùng nghĩa nhau.
- Số câu chính và câu phụ cho từng chiều; tổng 20–30 câu (điểm ngọt 24), bản free đúng 5 câu.
- Công thức chấm điểm viết thành văn bản + cách xử lý hoà điểm (theo BO-TIEU-CHI C1). Không có văn bản công thức → không code, không viết tiếp.
- Ánh xạ (mapping) sang khung gốc: mỗi chiều của mình tương ứng chiều nào trong khung nguồn Tầng 1.

### Bước 3 — Viết câu hỏi: bản địa hoá tình huống, giữ nguyên construct
- Ưu tiên dùng câu hỏi Tầng 1 (IPIP/RIASEC) làm gốc. Hai cách xử lý được phép: (a) dịch có kiểm chứng (xem Bước 5 về dịch ngược); (b) viết lại thành tình huống đời thường Việt Nam (gia đình, họ hàng, lớp học, công ty VN, nhóm bạn, tiền bạc hằng ngày...) nhưng vẫn đo đúng ý của câu gốc.
- **Bảng truy vết câu hỏi (bắt buộc):** mỗi câu trong sản phẩm phải có 1 dòng ghi: câu này đo chiều nào → dựa trên câu gốc/nguyên lý nào của nguồn → cách chấm (đáp án nào cộng cho chiều nào). Không truy vết được → bỏ câu đó.
- Chuẩn viết áp theo BO-TIEU-CHI B3: hỏi tình huống/hành vi thật, cấm hỏi tự đánh giá trực tiếp; câu ≤25 từ, đáp án ≤15 từ và tương đương độ dài; không đáp án đúng/sai, không đáp án "ngầu" hơn; không giả định hoàn cảnh khách; trộn 3 dạng câu (hồi tưởng / tình huống lựa chọn / phản ứng tự nhiên); trộn vị trí đáp án theo chiều.
- Riêng RIASEC: danh sách nghề gợi ý phải là nghề có thật và làm được tại Việt Nam (kèm kênh triển khai VN), không bê nguyên danh sách nghề Mỹ.

### Bước 4 — Dựng lớp vỏ (nơi duy nhất được "drama hoá")
- Đặt tên test và tên danh xưng kết quả bằng tiếng Việt, có hình tượng, dễ nhớ, dễ khoe (tránh mã vô hồn kiểu "CR-01" làm tên chính).
- Viết hook, kịch bản teaser, giọng văn báo cáo theo công thức học từ Tầng 2/Tầng 3.
- Luật cứng cho diễn giải (theo BO-TIEU-CHI A4 + C2): mọi câu chữ sắc sảo trong báo cáo phải bám vào dữ kiện thật của khách (trục điểm cao/thấp, nhóm hành vi họ đã chọn). Cấm câu Barnum rỗng áp cho ai cũng đúng, cấm bịa số liệu, cấm cam kết kết quả/thu nhập, cấm chẩn đoán. Mỗi chiều viết sẵn 3 mức diễn giải cao/trung bình/thấp, mỗi mức có ít nhất 2 chi tiết biểu hiện đời sống cụ thể.
- Thẻ kết quả/share và cách chia free/paid thiết kế ở bước này, theo phễu chuẩn BO-TIEU-CHI Mục D.

### Bước 5 — Hiệu chuẩn (KHÔNG được bỏ qua; thiếu bước này là lỗi quy trình)
1. **Kiểm bằng máy:** cân bằng bộ câu theo BO-TIEU-CHI B4 (câu chính mỗi chiều chênh ≤±2; điểm phụ chênh ≤±20%); chạy 4 hồ sơ giả lập toàn A/B/C/D + hồ sơ ngẫu nhiên, kết quả phải phân hoá hợp lý.
2. **Dịch ngược (với câu dịch từ nguồn tiếng Anh):** một người giỏi tiếng Anh (hoặc AI khác hãng, rồi người kiểm) dịch bản tiếng Việt ngược lại tiếng Anh, so với câu gốc; lệch nghĩa → sửa hoặc bỏ câu.
3. **Kiểm định kín 20–30 người thật:** đo 5 chỉ số go/no-go của BO-TIEU-CHI C4 (làm hết bài ≥70%; "đúng mình" ≥4/5; ≥30% muốn share; ≥30% gật đầu với giá dự kiến; câu bị ≥3 người chê phải sửa/bỏ và ghi nhật ký sửa test).
Chưa qua cổng này → chưa sang Bước 6, chưa thu tiền.

### Bước 6 — Đóng gói phễu và triển khai
- Lắp ráp theo BO-TIEU-CHI Mục D và checklist duyệt xuất bản Mục E: teaser chỉ hiện trục tín hiệu dẫn đầu (không gán danh xưng sớm), thẻ share miễn phí trước paywall, thanh toán 1 chạm mở khoá ngay + khôi phục quyền đã mua, báo cáo đủ 8 phần, đúng 1 gợi ý chính + 1 gợi ý phụ ở cuối báo cáo kèm câu "vì sao hợp với bạn".
- Trang bán/giới thiệu phải ghi đúng khung gốc và tầng khoa học của test (theo BO-TIEU-CHI A2): dùng Big Five-IPIP thì được nói Big Five-IPIP; phần nào là khám phá tự xây thì ghi khám phá.

### Bước 7 — Vòng lặp dữ liệu riêng (lợi thế dài hạn)
- Sau khi có dữ liệu người dùng thật, theo dõi: phân bố đáp án từng câu (câu nào >60% chọn cùng 1 đáp án → đưa vào danh sách sửa ở đợt hiệu chuẩn sau), nghề/gợi ý nào được xem và mua tiếp nhiều nhất, danh xưng nào được share nhiều nhất.
- Chỉ khi có dữ liệu thật đủ lớn (từ vài trăm lượt làm hoàn chỉnh trở lên) mới được dùng các câu dạng "người có trục X cao thường chọn..." — và phải ghi rõ đó là thống kê từ người dùng của chính sản phẩm, kèm cỡ mẫu.
- Định kỳ (mỗi test sau 500 lượt làm hoặc mỗi quý): hiệu chuẩn lại theo dữ liệu thật, cập nhật Hồ sơ nguồn và nhật ký sửa test. Dữ liệu người Việt của chính dự án là tài sản unique cuối cùng — đích đến của quy trình này là test của mình thuyết phục hơn cho người Việt so với bản gốc nước ngoài.

---

## 3. PHÂN CÔNG TRONG QUY TRÌNH (khớp bộ điều phối)

| Bước | Chủ việc chính | Hỗ trợ / Kiểm tra |
|---|---|---|
| 0. Hồ sơ nguồn | Muse | Batina duyệt chọn khung |
| 1. Chọn đề tài | Muse đề xuất theo bằng chứng cầu | Batina chốt |
| 2. Blueprint + công thức chấm | Muse | Codex kiểm tính khả thi khi code |
| 3. Viết câu hỏi + bảng truy vết | Muse | free-claude-code chỉ làm nháp biến thể, phải qua review |
| 4. Lớp vỏ (tên, hook, diễn giải) | Muse / Gemini (media) | Batina duyệt giọng điệu trước khi dùng |
| 5. Hiệu chuẩn | Codex (kiểm bằng máy, hồ sơ giả lập) + Muse (tổng hợp kiểm định người thật) | Batina tổ chức mời người test |
| 6. Đóng gói + triển khai | Codex (backend/thanh toán) + Antigravity (frontend) theo PROMPTS.md | Review chéo khác hãng, Batina merge |
| 7. Vòng lặp dữ liệu | Muse phân tích | Batina quyết thay đổi (mỗi lần 1 biến số) |

---

## 4. LỊCH SỬ ÁP DỤNG

- 26/11/2026: Ban hành v1.0. Test đầu tiên áp dụng quy trình này: bản xây lại của "Bản Đồ Ưu Thế" theo RIASEC + Big Five-IPIP (việc P1 còn nợ trong BO-TIEU-CHI Mục F). Các test làm trước ngày này (bản live hiện tại) không đi qua quy trình này và đang được xử lý theo lộ trình sửa P0/P1 riêng.
