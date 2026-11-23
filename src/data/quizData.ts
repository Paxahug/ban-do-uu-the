import type {
  ArchetypeProfile,
  DimensionKey,
  DimensionMeta,
  FunnelTopicPreview,
  QuizQuestion,
  SideHustleItem,
} from '../types/quiz.ts';

export const DIMENSIONS: Record<DimensionKey, DimensionMeta> = {
  creative: {
    key: 'creative',
    indexLabel: '01.',
    name: 'Sáng tạo & Đột phá',
    shortName: 'Sáng tạo',
    tagline: 'Biến ý tưởng mới thành sản phẩm có gu và khác biệt',
    description:
      'Khả năng nhìn thấy góc tiếp cận khác đám đông, liên kết các chi tiết rời rạc thành concept hấp dẫn về hình ảnh, câu chữ hoặc trải nghiệm.',
    strengthTitle: 'Tư duy tạo concept & khác biệt hóa tự nhiên',
    strengthDetail:
      'Bạn rất nhạy với thẩm mỹ, câu chuyện và xu hướng mới. Cùng một chủ đề quen thuộc, bạn thường tìm ra góc kể chuyện hoặc cách đóng gói khiến người khác phải dừng lại xem.',
    blindSpotTitle: 'Dễ bỏ dở ở giai đoạn hoàn thiện chi tiết lặp lại',
    blindSpotDetail:
      'Khi hứng thú ban đầu qua đi và công việc bước vào pha vận hành đều đặn mỗi ngày, bạn dễ nảy ra ý tưởng mới và bỏ ngang dự án cũ trước khi nó kịp tạo ra tiền.',
    blindSpotFix:
      'Đặt quy tắc "Hoàn thành 1 phiên bản nhỏ trong 7 ngày" và chỉ được mở dự án mới khi sản phẩm hiện tại đã có ít nhất 10 người dùng thật.',
  },
  logic: {
    key: 'logic',
    indexLabel: '02.',
    name: 'Tư duy Logic & Hệ thống',
    shortName: 'Logic',
    tagline: 'Giải mã vấn đề phức tạp thành quy trình rõ ràng',
    description:
      'Khả năng bóc tách nguyên nhân gốc rễ, làm việc chặt chẽ với số liệu, cấu trúc quy trình và tối ưu hiệu suất dựa trên bằng chứng thực tế.',
    strengthTitle: 'Phân tích sắc bén & xây dựng quy trình chuẩn xác',
    strengthDetail:
      'Bạn hiếm khi hành động theo cảm tính nhất thời. Trước một bài toán rối rắm, bạn biết cách chia nhỏ thành từng bước đo lường được và tìm ra điểm nghẽn nhanh hơn số đông.',
    blindSpotTitle: 'Phân tích quá kỹ dẫn đến chậm ra mắt thị trường',
    blindSpotDetail:
      'Xu hướng muốn mọi thứ phải hoàn hảo 100% về mặt số liệu và cấu trúc khiến bạn dễ trì hoãn việc tung sản phẩm hoặc ngại đăng nội dung khi chưa thấy thật chỉn chu.',
    blindSpotFix:
      'Áp dụng nguyên tắc 70%: Khi kế hoạch đã rõ 70%, hãy thử nghiệm quy mô nhỏ ngay lập tức để lấy dữ liệu thật từ khách hàng thay vì ngồi tối ưu trên giấy.',
  },
  social: {
    key: 'social',
    indexLabel: '03.',
    name: 'Giao tiếp & Kết nối',
    shortName: 'Giao tiếp',
    tagline: 'Tạo thiện cảm nhanh, thuyết phục và dẫn dắt cộng đồng',
    description:
      'Năng lực đọc hiểu tâm lý người đối diện, truyền đạt cuốn hút, xây dựng lòng tin tự nhiên và kết nối nguồn lực giữa nhiều nhóm người khác nhau.',
    strengthTitle: 'Khả năng tạo niềm tin & chuyển hóa mối quan hệ',
    strengthDetail:
      'Bạn có năng lượng khiến người khác cảm thấy thoải mái khi chia sẻ. Bạn biết cách điều chỉnh ngôn từ phù hợp với từng đối tượng để thuyết phục mà không tạo cảm giác ép buộc.',
    blindSpotTitle: 'Dễ ôm đồm kỳ vọng của người khác và phân tán năng lượng',
    blindSpotDetail:
      'Vì ngại từ chối hoặc muốn giữ hòa khí, bạn đôi khi nhận quá nhiều đầu việc hỗ trợ miễn phí, dẫn đến thiếu thời gian tập trung cho tài sản kiếm tiền riêng của mình.',
    blindSpotFix:
      'Tập thiết lập ranh giới rõ ràng: định giá cụ thể cho các buổi tư vấn/hỗ trợ chuyên môn và dành ít nhất 90 phút mỗi ngày làm việc không bị gián đoạn.',
  },
  intrapersonal: {
    key: 'intrapersonal',
    indexLabel: '04.',
    name: 'Nội tâm & Thấu cảm',
    shortName: 'Nội tâm',
    tagline: 'Hiểu sâu cảm xúc con người và chạm đúng nỗi đau tinh tế',
    description:
      'Khả năng tự nhận thức sâu sắc, lắng nghe không phán xét và nắm bắt những chuyển biến tâm lý tinh vi mà người ngoài thường bỏ qua.',
    strengthTitle: 'Chiều sâu cảm xúc & sức mạnh của sự thấu hiểu',
    strengthDetail:
      'Bạn cảm nhận rất rõ điều gì thực sự đang khiến người khác băn khoăn. Đây là vũ khí cực mạnh khi viết nội dung chữa lành, chăm sóc khách hàng cao cấp hoặc làm cố vấn 1-1.',
    blindSpotTitle: 'Dễ tự nghi ngờ bản thân và ngại bán hàng công khai',
    blindSpotDetail:
      'Bạn thường đánh giá thấp giá trị mình tạo ra hoặc sợ người khác nghĩ mình "thực dụng" khi gắn giá tiền vào sản phẩm/dịch vụ, khiến thu nhập chưa tương xứng với năng lực.',
    blindSpotFix:
      'Thay đổi góc nhìn: bán hàng là giúp người cần tìm đúng giải pháp nhanh hơn. Bắt đầu từ sản phẩm phễu giá nhỏ (19.000đ – 99.000đ) để tạo thói quen nhận tiền tự nhiên.',
  },
  execution: {
    key: 'execution',
    indexLabel: '05.',
    name: 'Thực thi & Kỷ luật',
    shortName: 'Thực thi',
    tagline: 'Biến kế hoạch trên giấy thành kết quả thực tế đúng hẹn',
    description:
      'Sức bền bỉ trong hành động, khả năng quản lý tiến độ, giữ nhịp làm việc ổn định và giải quyết triệt để các đầu việc vận hành thực tế.',
    strengthTitle: 'Độ tin cậy cao & tốc độ biến ý tưởng thành doanh thu',
    strengthDetail:
      'Trong khi nhiều người chỉ dừng lại ở việc bàn luận, bạn là người xắn tay vào làm ngay. Sự đều đặn và đúng hẹn giúp bạn giữ chân khách hàng cũ rất tốt và tạo dòng tiền bền vững.',
    blindSpotTitle: 'Dễ rơi vào bẫy "bận rộn" mà quên chọn đòn bẩy cao hơn',
    blindSpotDetail:
      'Bạn làm việc rất chăm chỉ nhưng đôi khi bán sức lao động theo giờ với đơn giá thấp thay vì đóng gói quy trình thành sản phẩm số hoặc gói dịch vụ giá trị cao.',
    blindSpotFix:
      'Mỗi cuối tháng, rà lại 20% công việc mang lại 80% thu nhập, chuẩn hóa thành checklist cố định và nâng đơn giá dịch vụ lên 15–20% cho khách mới.',
  },
  intuition: {
    key: 'intuition',
    indexLabel: '06.',
    name: 'Trực giác & Chiến lược',
    shortName: 'Trực giác',
    tagline: 'Nhìn thấy bức tranh lớn và đánh hơi cơ hội trước đám đông',
    description:
      'Khả năng tổng hợp tín hiệu mờ nhạt từ thị trường, nhận diện xu hướng sớm và chọn đúng thời điểm hoặc thị trường ngách ít cạnh tranh.',
    strengthTitle: 'Tầm nhìn chọn ngách & độ nhạy cơ hội thị trường',
    strengthDetail:
      'Bạn có cảm quan rất tốt về việc "cái gì sắp lên ngôi" và "khách hàng thực sự muốn mua điều gì". Bạn không thích đi vào lối mòn cạnh tranh về giá mà luôn tìm cửa ngách thông minh.',
    blindSpotTitle: 'Dễ nóng vội nhảy qua cơ hội mới trước khi kịp hái quả',
    blindSpotDetail:
      'Thấy quá nhiều cơ hội hấp dẫn cùng lúc khiến bạn dễ bị FOMO, thay đổi hướng đi liên tục và thiếu kiên nhẫn với giai đoạn tích lũy nền móng ban đầu.',
    blindSpotFix:
      'Chọn duy nhất 1 kênh chính (ví dụ: Threads hoặc TikTok) và cam kết chạy tối thiểu 60 ngày liên tục trước khi đánh giá lại chiến lược.',
  },
};

export const DIMENSION_ORDER: DimensionKey[] = [
  'creative',
  'logic',
  'social',
  'intrapersonal',
  'execution',
  'intuition',
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ==================== STAGE 1: 5 FREE QUESTIONS ====================
  {
    id: 1,
    stage: 'free',
    context: 'Tình huống cuối tuần',
    question:
      'Đột nhiên nhận được một đề nghị hợp tác gấp vào sáng thứ Bảy với một bài toán hoàn toàn mới, phản ứng đầu tiên của bạn là gì?',
    options: [
      {
        id: 'q1-a',
        text: 'Mở ghi chú phân tích kỹ yêu cầu, chi phí thời gian và rủi ro rồi mới nhận lời',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q1-b',
        text: 'Gọi điện trao đổi nhanh với người gửi để nắm rõ kỳ vọng và tạo kết nối ngay',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q1-c',
        text: 'Trong đầu lập tức nảy ra vài ý tưởng độc lạ khiến dự án này thú vị hơn hẳn',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q1-d',
        text: 'Tạm dừng vài phút tự hỏi xem việc này có thực sự hợp giá trị và năng lượng của mình không',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 2,
    stage: 'free',
    context: 'Thói quen lướt mạng xã hội',
    question:
      'Khi thấy một kênh TikTok hoặc Threads bất ngờ viral và bán rất chạy một sản phẩm nhỏ, điều gì thu hút bạn đầu tiên?',
    options: [
      {
        id: 'q2-a',
        text: 'Cách họ dựng hình ảnh, đặt tiêu đề và chọn góc kể chuyện quá cuốn hút',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q2-b',
        text: 'Phễu bán hàng phía sau: họ kéo traffic từ đâu, chuyển đổi thế nào và biên lợi nhuận bao nhiêu',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q2-c',
        text: 'Tò mò xem họ làm sao để triển khai đều đặn mỗi ngày mà vẫn giữ chất lượng ổn định',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q2-d',
        text: 'Đọc phần bình luận để hiểu vì sao người xem lại thấy đồng cảm và sẵn sàng rút ví',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 3,
    stage: 'free',
    context: 'Vai trò tự nhiên trong nhóm',
    question:
      'Khi cùng nhóm bạn lên kế hoạch mở một dự án nhỏ hoặc một chuyến đi đông người, bạn thường tự nhiên nhận phần việc nào?',
    options: [
      {
        id: 'q3-a',
        text: 'Lập bảng ngân sách, chia đầu việc và kiểm tra từng hạng mục cho khỏi sót',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q3-b',
        text: 'Là người khuấy động tinh thần, kết nối các thành viên và thương lượng với đối tác',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q3-c',
        text: 'Đề xuất điểm nhấn khác biệt để trải nghiệm này đáng nhớ chứ không bị rập khuôn',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q3-d',
        text: 'Nhìn tổng thể phương án và cảnh báo sớm những chỗ dễ phát sinh trục trặc nhất',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 4,
    stage: 'free',
    context: 'Khoảnh khắc nạp năng lượng',
    question:
      'Một buổi tối sau giờ làm khiến bạn cảm thấy "được là chính mình" và hào hứng nhất là khi bạn:',
    options: [
      {
        id: 'q4-a',
        text: 'Hoàn thành sạch sẽ danh sách việc cần làm và nhìn thấy tiến độ tăng lên rõ rệt',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q4-b',
        text: 'Ngồi quán cà phê yên tĩnh, viết nhật ký, đọc sách sâu hoặc sắp xếp lại suy nghĩ',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'creative',
        secondaryScore: 1,
      },
      {
        id: 'q4-c',
        text: 'Hẹn bạn bè, đối tác trò chuyện cởi mở và nghe thêm nhiều câu chuyện thú vị từ họ',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q4-d',
        text: 'Mày mò một công cụ mới, thiết kế thử thứ gì đó hoặc học một mẹo tối ưu công việc',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'creative',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 5,
    stage: 'free',
    context: 'Giả định có 10 triệu nhàn rỗi',
    question:
      'Nếu có 10 triệu đồng và 2 giờ mỗi tối để bắt đầu một nghề tay trái, hướng đi nào khiến bạn thấy tự tin nhất?',
    options: [
      {
        id: 'q5-a',
        text: 'Tìm một ngách đang có nhu cầu tăng nhanh, test nhanh mô hình phễu giá nhỏ để đo thị trường',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q5-b',
        text: 'Đóng gói kiến thức thành template, hệ thống tự động hoặc dịch vụ tối ưu quy trình cho doanh nghiệp nhỏ',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q5-c',
        text: 'Xây dựng thương hiệu cá nhân qua hình ảnh, video hoặc nội dung sáng tạo mang dấu ấn riêng',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q5-d',
        text: 'Làm dịch vụ đồng hành 1-1, viết nội dung sâu sắc hoặc xây cộng đồng nhỏ gắn kết cao',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
    ],
  },

  // ==================== STAGE 2: 19 PRO QUESTIONS (Q6 - Q24) ====================
  {
    id: 6,
    stage: 'pro',
    context: 'Kỹ năng học tập tự nhiên',
    question:
      'Khi cần học gấp một phần mềm hoặc kỹ năng hoàn toàn mới để phục vụ công việc, cách nào giúp bạn nắm bắt nhanh nhất?',
    options: [
      {
        id: 'q6-a',
        text: 'Đọc tài liệu cấu trúc từ gốc đến ngọn để hiểu nguyên lý vận hành rồi mới thực hành',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q6-b',
        text: 'Bắt tay làm ngay một dự án thật, vướng đâu tra cứu đó để có sản phẩm sớm nhất',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q6-c',
        text: 'Hỏi người đã làm giỏi hoặc tham gia nhóm thực chiến để trao đổi trực tiếp',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q6-d',
        text: 'Thử nghiệm phá cách các tính năng theo ý mình để xem có thể tạo ra điều gì mới lạ',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 7,
    stage: 'pro',
    context: 'Xử lý phản hồi tiêu cực',
    question:
      'Một khách hàng hoặc sếp góp ý khá thẳng thắn rằng sản phẩm của bạn chưa đạt kỳ vọng. Bạn thường xử lý thế nào?',
    options: [
      {
        id: 'q7-a',
        text: 'Tách cảm xúc ra khỏi công việc, hỏi rõ tiêu chí cụ thể nào chưa đạt để sửa theo danh sách',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q7-b',
        text: 'Lắng nghe cảm xúc phía sau lời chê để hiểu họ thực sự đang lo lắng điều gì',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q7-c',
        text: 'Chủ động trò chuyện mềm mỏng, xoa dịu bầu không khí và đề xuất phương án đôi bên cùng thắng',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q7-d',
        text: 'Coi đó là tín hiệu để xoay trục cách làm sáng tạo hơn hoặc nâng cấp toàn bộ trải nghiệm',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 8,
    stage: 'pro',
    context: 'Thói quen chi tiêu & đầu tư bản thân',
    question:
      'Khi cân nhắc bỏ tiền mua một khóa học online hoặc công cụ làm việc giá 1 – 2 triệu đồng, yếu tố nào quyết định việc bạn xuống tiền?',
    options: [
      {
        id: 'q8-a',
        text: 'Lộ trình bài bản, có case study số liệu rõ ràng và tính được thời gian hoàn vốn',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q8-b',
        text: 'Người dạy có năng lượng chân thật, có cộng đồng học viên chất lượng để mở rộng quan hệ',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q8-c',
        text: 'Cảm giác "đúng thời điểm" — bạn nhìn thấy cơ hội ứng dụng ngay vào thị trường hiện tại',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'creative',
        secondaryScore: 1,
      },
      {
        id: 'q8-d',
        text: 'Có bài tập thực hành cụ thể, mẫu sẵn áp dụng được luôn vào công việc ngày mai',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 9,
    stage: 'pro',
    context: 'Ký ức thời đi học',
    question:
      'Nhớ lại hồi đi học hoặc những năm đầu đi làm, lời khen nào bạn nhận được lặp đi lặp lại nhiều nhất từ người xung quanh?',
    options: [
      {
        id: 'q9-a',
        text: '"Giao việc cho bạn này cực kỳ yên tâm, lúc nào cũng xong gọn và đúng hạn"',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q9-b',
        text: '"Nói chuyện với bạn thấy nhẹ lòng hẳn, bạn hiểu người khác sâu sắc thật sự"',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q9-c',
        text: '"Sao đầu óc bạn hay nghĩ ra mấy ý tưởng độc đáo và gu thẩm mỹ tốt thế?"',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q9-d',
        text: '"Bạn nhìn vấn đề chuẩn ghê, đoán trước được chuyện gì sắp xảy ra luôn"',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 10,
    stage: 'pro',
    context: 'Áp lực deadline gấp',
    question:
      'Chỉ còn 24 giờ trước hạn chót nhưng khối lượng công việc vẫn còn khá nhiều, chiến thuật quen thuộc của bạn là:',
    options: [
      {
        id: 'q10-a',
        text: 'Cắt bỏ ngay các chi tiết rườm rà, khóa điện thoại và chạy nước rút theo từng mốc giờ cố định',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q10-b',
        text: 'Tìm ra 20% phần việc tạo ra 80% giá trị để tập trung làm xuất sắc nhất phần đó',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q10-c',
        text: 'Huy động sự hỗ trợ, chia sẻ đầu việc hoặc thương lượng lại phạm vi hợp lý với các bên',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q10-d',
        text: 'Tìm một cách tiếp cận ngắn gọn, sáng tạo bất ngờ để giải quyết bài toán thay vì làm theo lối cũ',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 11,
    stage: 'pro',
    context: 'Quan sát ở quán cà phê',
    question:
      'Ngồi một mình ở một quán cà phê mới mở rất đông khách, suy nghĩ nào dễ lóe lên trong đầu bạn nhất?',
    options: [
      {
        id: 'q11-a',
        text: 'Chú ý ánh sáng, bảng màu, thiết kế menu và cảm xúc không gian quán tạo ra',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q11-b',
        text: 'Nhẩm tính giá ly nước, chi phí mặt bằng, tốc độ quay vòng bàn và ước lượng doanh thu ngày',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q11-c',
        text: 'Quan sát cách nhân viên phối hợp pha chế, ra đồ có bị ùn ứ giờ cao điểm hay không',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q11-d',
        text: 'Quan sát những nhóm khách xung quanh, câu chuyện của họ và bầu không khí kết nối tại đây',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 12,
    stage: 'pro',
    context: 'Khi viết một bài đăng chia sẻ',
    question:
      'Nếu viết một bài chia sẻ trên Facebook hoặc Threads về kinh nghiệm làm việc của bạn, phong cách nào giống bạn nhất?',
    options: [
      {
        id: 'q12-a',
        text: 'Gạch đầu dòng rõ ràng, có khung tư duy 3 bước và ví dụ thực tế để ai đọc cũng áp dụng được',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q12-b',
        text: 'Kể một câu chuyện chân thật, giàu chiêm nghiệm chạm đến nỗi lòng của người đọc',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'creative',
        secondaryScore: 1,
      },
      {
        id: 'q12-c',
        text: 'Mở đầu bằng một nhận định sắc sảo đi ngược số đông để khơi gợi thảo luận sôi nổi',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q12-d',
        text: 'Đặt câu hỏi tương tác gần gũi, trả lời từng bình luận nhiệt tình như đang trò chuyện với bạn bè',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 13,
    stage: 'pro',
    context: 'Ra quyết định lớn trong sự nghiệp',
    question:
      'Khi đứng trước ngã rẽ chuyển việc hoặc thử sức lĩnh vực mới mà dữ liệu chưa đủ 100%, bạn tin vào điều gì nhất?',
    options: [
      {
        id: 'q13-a',
        text: 'Cảm nhận bên trong xem môi trường đó có cho mình sự bình an và ý nghĩa lâu dài không',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q13-b',
        text: 'Trực giác về đà tăng trưởng của ngành đó trong 2 – 3 năm tới',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'creative',
        secondaryScore: 1,
      },
      {
        id: 'q13-c',
        text: 'Lập bảng chấm điểm có trọng số: lương, kỹ năng học được, cơ hội thăng tiến và rủi ro',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q13-d',
        text: 'Hỏi ý kiến những người anh chị đi trước có kinh nghiệm thực tế để có góc nhìn đa chiều',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 14,
    stage: 'pro',
    context: 'Quản lý thời gian cá nhân',
    question:
      'Nhìn vào điện thoại hoặc sổ tay của bạn hiện tại, cách bạn tổ chức công việc thường giống kiểu nào nhất?',
    options: [
      {
        id: 'q14-a',
        text: 'Lịch trình rõ ràng theo khung giờ hoặc checklist ưu tiên, xong việc nào gạch bỏ việc đó',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q14-b',
        text: 'Nhiều ghi chú ý tưởng ngẫu hứng, ảnh chụp màn hình truyền cảm hứng và moodboard',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q14-c',
        text: 'Một hệ thống phân loại thư mục, Notion hoặc bảng tính liên kết logic theo dự án',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q14-d',
        text: 'Ít ghi chi tiết nhỏ nhưng luôn nhớ rõ mục tiêu lớn và các cuộc hẹn quan trọng với người khác',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 15,
    stage: 'pro',
    context: 'Khi bạn bè nhờ tư vấn',
    question:
      'Một người bạn thân đang bế tắc vì chán công việc hiện tại và tìm đến bạn tâm sự, bạn thường giúp họ theo cách nào?',
    options: [
      {
        id: 'q15-a',
        text: 'Kiên nhẫn lắng nghe trọn vẹn, đặt vài câu hỏi nhẹ nhàng giúp bạn ấy tự gọi tên điều mình muốn',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q15-b',
        text: 'Vạch ra lộ trình hành động thực tế trong 3 tháng: cần tiết kiệm bao nhiêu, học gì, nộp CV ra sao',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q15-c',
        text: 'Gợi ý ngay một hướng đi mới mẻ hoặc kết hợp kỹ năng sẵn có theo cách bạn ấy chưa từng nghĩ tới',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q15-d',
        text: 'Nhớ ngay đến vài người quen đang tuyển hoặc làm trong ngành đó để giới thiệu kết nối giúp',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 16,
    stage: 'pro',
    context: 'Động lực kiếm thêm thu nhập',
    question:
      'Điều gì khiến bạn cảm thấy "đã" nhất khi kiếm được những đồng tiền đầu tiên từ nghề tay trái?',
    options: [
      {
        id: 'q16-a',
        text: 'Sản phẩm mang dấu ấn sáng tạo của riêng mình được thị trường yêu thích và đón nhận',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q16-b',
        text: 'Chứng minh được mô hình và phán đoán thị trường của mình là chính xác',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q16-c',
        text: 'Nhận được tin nhắn cảm ơn chân thành từ khách hàng vì mình đã giải quyết đúng nỗi đau của họ',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q16-d',
        text: 'Nhìn thấy dòng tiền về đều đặn mỗi tuần nhờ hệ thống vận hành trơn tru mình tự tay xây',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 17,
    stage: 'pro',
    context: 'Môi trường làm việc lý tưởng',
    question:
      'Nếu được chọn cách làm việc cho dự án cá nhân trong 1 năm tới, kịch bản nào giúp bạn phát huy tối đa phong độ?',
    options: [
      {
        id: 'q17-a',
        text: 'Làm việc độc lập trong không gian yên tĩnh, tự chủ nhịp độ và đi sâu vào chất lượng chuyên môn',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q17-b',
        text: 'Thường xuyên gặp gỡ khách hàng, phỏng vấn, dẫn dắt workshop hoặc xây dựng đội nhóm năng động',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'creative',
        secondaryScore: 1,
      },
      {
        id: 'q17-c',
        text: 'Tự do thử nghiệm nhiều format nội dung, thiết kế và ý tưởng mới mỗi tuần không bị gò bó',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q17-d',
        text: 'Có KPI rõ ràng theo từng tuần, công cụ đo lường minh bạch và tối ưu dần từng chỉ số',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 18,
    stage: 'pro',
    context: 'Gặp sự cố khi bán hàng online',
    question:
      'Bạn vừa ra mắt một dịch vụ/sản phẩm số nhỏ nhưng 3 ngày đầu mới chỉ có lượt xem mà chưa có đơn hàng. Bạn sẽ làm gì trước tiên?',
    options: [
      {
        id: 'q18-a',
        text: 'Kiểm tra lại từng bước trong phễu: tỷ lệ bấm link, điểm rơi thoát trang và giá bán có bị nghẽn đâu không',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q18-b',
        text: 'Nhắn tin hỏi trực tiếp 5 người quen trong tệp khách hàng mục tiêu để nghe cảm nhận thật của họ',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q18-c',
        text: 'Đổi mới ngay hình ảnh bìa, câu tiêu đề mở đầu và góc tiếp cận sao cho đánh trúng tò mò hơn',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q18-d',
        text: 'Kiên trì điều chỉnh nhỏ từng ngày và tăng tần suất đăng bài đều đặn đủ 14 ngày để tạo độ tin cậy',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 19,
    stage: 'pro',
    context: 'Khả năng nhận diện xu hướng',
    question:
      'Khi một công nghệ mới (như AI tạo ảnh, công cụ tự động hóa hay nền tảng mới) xuất hiện ở Việt Nam, bạn thường thuộc nhóm nào?',
    options: [
      {
        id: 'q19-a',
        text: 'Nghĩ ngay xem công nghệ này có thể ghép vào mô hình kinh doanh nào để kiếm tiền sớm nhất',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q19-b',
        text: 'Thử ngay xem nó giúp mình sáng tạo hình ảnh, câu chữ hoặc sản phẩm thẩm mỹ hơn thế nào',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q19-c',
        text: 'Đợi qua giai đoạn ồn ào ban đầu, chọn đúng 1 công cụ thực sự hữu ích rồi dùng triệt để cho công việc',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q19-d',
        text: 'Chia sẻ trải nghiệm dễ hiểu cho mọi người xung quanh và hướng dẫn họ cùng ứng dụng',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 20,
    stage: 'pro',
    context: 'Thương lượng giá dịch vụ',
    question:
      'Khi khách hàng đề nghị giảm giá 30% cho một sản phẩm hoặc gói dịch vụ bạn làm, phản xạ tự nhiên của bạn là:',
    options: [
      {
        id: 'q20-a',
        text: 'Giữ vững giá trị cốt lõi, đề xuất tách nhỏ gói dịch vụ để vừa ngân sách của họ thay vì hạ giá vô lý',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q20-b',
        text: 'Trò chuyện khéo léo để nhấn mạnh lợi ích họ nhận được và tặng thêm một giá trị nhỏ tạo thiện cảm',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q20-c',
        text: 'Cân nhắc xem khách hàng này có mang lại cơ hội dài hạn hoặc mối quan hệ chiến lược nào không',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q20-d',
        text: 'Hơi lưỡng lự vì muốn giúp họ, nhưng cần tự nhắc bản thân tôn trọng công sức và ranh giới của mình',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 21,
    stage: 'pro',
    context: 'Thứ làm bạn mất năng lượng nhất',
    question:
      'Trong một công việc, tình huống nào dưới đây khiến bạn cảm thấy cạn kiệt cảm hứng nhanh nhất?',
    options: [
      {
        id: 'q21-a',
        text: 'Phải làm đi làm lại một khuôn mẫu cứng nhắc, không được phép thử nghiệm hay sáng tạo gì mới',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q21-b',
        text: 'Mọi thứ thiếu quy trình, dữ liệu mập mờ và quyết định thay đổi xoành xoạch theo cảm tính',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q21-c',
        text: 'Phải ngồi làm việc một mình cả tuần mà không được tương tác, trao đổi hay kết nối với ai',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'creative',
        secondaryScore: 1,
      },
      {
        id: 'q21-d',
        text: 'Làm một việc hoàn toàn trái với giá trị sống hoặc môi trường đầy cạnh tranh thiếu sự chân thành',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 22,
    stage: 'pro',
    context: 'Phong cách giải quyết mâu thuẫn',
    question:
      'Trong một dự án có hai cộng sự bất đồng gay gắt về hướng triển khai, vai trò bạn thường đảm nhận là:',
    options: [
      {
        id: 'q22-a',
        text: 'Lắng nghe riêng từng người để hiểu nút thắt cảm xúc rồi giúp cả hai hạ nhiệt',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q22-b',
        text: 'Đưa cuộc thảo luận quay về mục tiêu chung và tiêu chí đánh giá khách quan bằng số liệu',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
      {
        id: 'q22-c',
        text: 'Đề xuất phương án thứ ba kết hợp ưu điểm của cả hai để thoát khỏi thế bế tắc',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'creative',
        secondaryScore: 1,
      },
      {
        id: 'q22-d',
        text: 'Chốt nhanh phương án khả thi nhất để test thử trong 3 ngày thay vì tranh luận kéo dài',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'intuition',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 23,
    stage: 'pro',
    context: 'Khả năng tạo giá trị bền vững',
    question:
      'Nếu phải chọn một "tài sản số" để xây dựng trong 6 tháng tới ngoài giờ hành chính, bạn thích sở hữu thứ gì nhất?',
    options: [
      {
        id: 'q23-a',
        text: 'Một bộ sản phẩm số/template giải quyết gọn gàng một bài toán thực tế, bán tự động 24/7',
        dimension: 'logic',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
      {
        id: 'q23-b',
        text: 'Một kênh nội dung có phong cách riêng biệt khiến người xem nhận ra ngay từ 3 giây đầu',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q23-c',
        text: 'Một cộng đồng nhỏ nhưng trung thành, nơi mọi người tin tưởng giới thiệu sản phẩm cho nhau',
        dimension: 'social',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q23-d',
        text: 'Một danh mục nhiều ngách sản phẩm nhỏ được tối ưu bài bản, cái nào thắng thì nhân bản nhanh',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
    ],
  },
  {
    id: 24,
    stage: 'pro',
    context: 'Tầm nhìn 12 tháng tới',
    question:
      'Điều bạn mong muốn thay đổi rõ rệt nhất ở bản thân sau 1 năm xây dựng nguồn thu nhập thứ hai là gì?',
    options: [
      {
        id: 'q24-a',
        text: 'Có một hệ thống làm việc kỷ luật, thu nhập phụ đều đặn giúp tài chính an toàn hơn hẳn',
        dimension: 'execution',
        score: 3,
        secondaryDimension: 'logic',
        secondaryScore: 1,
      },
      {
        id: 'q24-b',
        text: 'Tự do thể hiện cá tính, biến gu thẩm mỹ và sự sáng tạo của mình thành thương hiệu riêng',
        dimension: 'creative',
        score: 3,
        secondaryDimension: 'intrapersonal',
        secondaryScore: 1,
      },
      {
        id: 'q24-c',
        text: 'Hiểu sâu bản thân, sống chậm hơn nhưng làm công việc thực sự mang lại giá trị cho người khác',
        dimension: 'intrapersonal',
        score: 3,
        secondaryDimension: 'social',
        secondaryScore: 1,
      },
      {
        id: 'q24-d',
        text: 'Nắm trong tay kỹ năng nhìn thị trường và mở rộng quy mô để sẵn sàng bước ra làm chủ khi chín muồi',
        dimension: 'intuition',
        score: 3,
        secondaryDimension: 'execution',
        secondaryScore: 1,
      },
    ],
  },
];

export const ARCHETYPES: Record<DimensionKey, ArchetypeProfile> = {
  creative: {
    primaryDimension: 'creative',
    code: 'CR-01',
    title: 'Kiến Trúc Sư Ý Tưởng',
    shortDesc: 'Nhạy bén với thẩm mỹ, câu chuyện và cách đóng gói khác biệt.',
    teaserInsight:
      '5 câu đầu cho thấy bạn sở hữu radar nhận diện cái đẹp và góc nhìn mới lạ cao hơn mặt bằng chung. Bạn rất dễ chán công việc rập khuôn nhưng lại bùng nổ khi được tự tay tạo hình một concept riêng.',
    deepSummary:
      'Tài sản lớn nhất của bạn là khả năng biến những thứ bình thường thành trải nghiệm có gu và đáng nhớ. Ở thị trường nội dung và sản phẩm số Việt Nam hiện nay, người biết kể chuyện bằng hình ảnh và cảm xúc luôn chiếm lợi thế thu hút chú ý với chi phí quảng cáo thấp nhất.',
    signatureQuote: 'Không đi theo lối mòn — biến góc nhìn riêng thành giá trị thật.',
    rarityText: 'Nhóm 14% thiên hướng sáng tạo ứng dụng',
  },
  logic: {
    primaryDimension: 'logic',
    code: 'LG-02',
    title: 'Nhà Thiết Kế Hệ Thống',
    shortDesc: 'Tư duy mạch lạc, sắc bén với dữ liệu và tối ưu hóa hiệu suất.',
    teaserInsight:
      'Qua 5 tình huống mở đầu, não bộ bạn có xu hướng tự động sắp xếp hỗn loạn thành cấu trúc rõ ràng. Bạn không thích nói chung chung mà luôn tìm cơ chế cốt lõi phía sau mọi kết quả.',
    deepSummary:
      'Bạn có lợi thế vượt trội trong các nghề tay trái đòi hỏi độ chính xác, cấu trúc và giải quyết vấn đề cụ thể. Khách hàng doanh nghiệp nhỏ và cá nhân bận rộn sẵn sàng trả tiền rất tốt cho người giúp họ tiết kiệm thời gian bằng quy trình, bảng tính, tự động hóa hoặc phân tích dữ liệu.',
    signatureQuote: 'Cấu trúc rõ ràng tạo nên tự do và dòng tiền bền vững.',
    rarityText: 'Nhóm 12% tư duy hệ thống sắc bén',
  },
  social: {
    primaryDimension: 'social',
    code: 'SC-03',
    title: 'Người Dẫn Dắt Kết Nối',
    shortDesc: 'Tạo thiện cảm tự nhiên, truyền cảm hứng và chuyển hóa niềm tin.',
    teaserInsight:
      '5 câu trả lời đầu tiên bộc lộ năng lực đọc vị không khí giao tiếp cực nhạy. Bạn có khả năng biến người lạ thành người quen rất nhanh — một kỹ năng hiếm khi tạo dựng được chỉ qua sách vở.',
    deepSummary:
      'Trong kỷ nguyên AI tạo nội dung hàng loạt, sự kết nối thật giữa người với người trở thành tài sản đắt giá nhất. Bạn đặc biệt phù hợp với các mô hình kiếm tiền dựa trên uy tín cá nhân, cộng đồng, tư vấn bán hàng giá trị cao hoặc kết nối đối tác.',
    signatureQuote: 'Mối quan hệ chất lượng là đòn bẩy ngắn nhất dẫn đến cơ hội.',
    rarityText: 'Nhóm 16% thiên hướng ảnh hưởng xã hội',
  },
  intrapersonal: {
    primaryDimension: 'intrapersonal',
    code: 'IN-04',
    title: 'Người Thấu Cảm Chiều Sâu',
    shortDesc: 'Nhìn thấu cảm xúc tinh tế, tạo ra sản phẩm và lời khuyên chạm tim.',
    teaserInsight:
      '5 tình huống đầu tiên phản ánh chiều sâu nội tâm hiếm thấy. Bạn không bị cuốn theo sự ồn ào bề nổi mà thường nhìn thẳng vào động cơ và cảm xúc thật phía sau hành vi của con người.',
    deepSummary:
      'Bạn sở hữu lợi thế tự nhiên ở những thị trường ngách có độ trung thành cực cao: viết lách sâu sắc, tư vấn định hướng, chữa lành, giáo dục cá nhân hóa hoặc xây thương hiệu có câu chuyện chân thật. Người dùng ở Việt Nam ngày càng tìm đến những giọng nói điềm tĩnh, hiểu mình như bạn.',
    signatureQuote: 'Hiểu sâu một người còn giá trị hơn nói lớn trước ngàn người.',
    rarityText: 'Nhóm 11% trí tuệ nội tâm sâu sắc',
  },
  execution: {
    primaryDimension: 'execution',
    code: 'EX-05',
    title: 'Chiến Binh Thực Thi',
    shortDesc: 'Kỷ luật vững vàng, tốc độ triển khai cao và đáng tin cậy tuyệt đối.',
    teaserInsight:
      '5 câu đầu cho thấy điểm mạnh cực kỳ thực chiến của bạn: nói là làm, ít sa đà vào lý thuyết suông. Đây là tố chất quyết định 80% tỷ lệ sống sót khi bắt đầu một nghề tay trái.',
    deepSummary:
      'Rất nhiều người giỏi ý tưởng nhưng thất bại vì không duy trì được nhịp làm việc quá 2 tuần. Bạn có sức bền và tính kỷ luật để đi hết chặng đường. Chỉ cần chọn đúng mô hình có đòn bẩy tốt thay vì bán sức theo giờ, bạn sẽ là người hái ra tiền sớm và ổn định nhất.',
    signatureQuote: 'Kỷ luật đều đặn mỗi ngày đánh bại mọi cảm hứng nhất thời.',
    rarityText: 'Nhóm 15% năng lực thực thi bền bỉ',
  },
  intuition: {
    primaryDimension: 'intuition',
    code: 'ST-06',
    title: 'Nhà Chiến Lược Đón Sóng',
    shortDesc: 'Nhạy bén với xu hướng ngách, tư duy đòn bẩy và nhìn thấy cơ hội sớm.',
    teaserInsight:
      '5 câu trả lời mở đầu cho thấy bạn luôn nhìn rộng hơn phạm vi công việc trước mắt. Bạn có bản năng "đánh hơi" xem thị trường đang thiếu gì và cách nào để tạo kết quả lớn từ nguồn lực nhỏ.',
    deepSummary:
      'Bạn sinh ra để tìm thị trường ngách thông minh và vận hành mô hình sản phẩm phễu. Thay vì cạnh tranh trực diện ở những chỗ đã đông người, bạn luôn biết cách đóng gói lại nhu cầu có sẵn theo góc nhìn mới, thử nghiệm nhanh và nhân bản cái hiệu quả.',
    signatureQuote: 'Chọn đúng ngách quan trọng hơn chạy thật nhanh trên đường cũ.',
    rarityText: 'Nhóm 10% tư duy chiến lược đón đầu',
  },
};

export const SECONDARY_MODIFIERS: Record<DimensionKey, string> = {
  creative: 'mang màu sắc Sáng tạo',
  logic: 'có nền tảng Hệ thống',
  social: 'giàu sức lan tỏa Kết nối',
  intrapersonal: 'với chiều sâu Thấu cảm',
  execution: 'đầy bản lĩnh Thực thi',
  intuition: 'sắc sảo tầm nhìn Chiến lược',
};

export const SIDE_HUSTLES: SideHustleItem[] = [
  {
    id: 'digital-funnel-products',
    title: 'Kinh doanh Sản phẩm số phễu giá nhỏ (Ebook, Template, Quiz)',
    category: 'Sản phẩm số tự động',
    primaryDimensions: ['intuition', 'logic'],
    incomeRange: '10 – 35 triệu/tháng',
    startupCost: 'Dưới 500.000đ',
    channels: 'Threads · TikTok · Landing Page VietQR',
    whyItFits:
      'Bạn nhạy bén với nhu cầu thị trường và biết cách đóng gói kiến thức thành hệ thống gọn gàng. Mô hình giá nhỏ 19k – 99k đánh vào quyết định mua nhanh, biên lợi nhuận gần như 95% và dễ nhân bản.',
    weekOneAction:
      'Chọn 1 nỗi đau cụ thể (tài chính cá nhân, CV xin việc, lịch học tiếng Anh), tạo 1 bộ template mẫu miễn phí và đăng bài chia sẻ câu chuyện trên Threads kèm link nhận quà.',
  },
  {
    id: 'koc-niche-creator',
    title: 'Xây kênh Content Creator / KOC ngách thẩm mỹ & Affiliate',
    category: 'Nội dung & Thương hiệu cá nhân',
    primaryDimensions: ['creative', 'social'],
    incomeRange: '8 – 28 triệu/tháng',
    startupCost: '0đ (dùng điện thoại sẵn có)',
    channels: 'TikTok Shop · Instagram Reels · Threads',
    whyItFits:
      'Sự kết hợp giữa gu thẩm mỹ tự nhiên và khả năng trò chuyện gần gũi giúp video của bạn giữ chân người xem rất tốt. Không cần hàng triệu follow, chỉ cần 5.000 – 15.000 người xem đúng ngách đã có thể nhận booking và hoa hồng đều.',
    weekOneAction:
      'Chọn 1 ngách bạn thật sự hay mua (đồ decor bàn làm việc, skincare tối giản, sách/văn phòng phẩm), quay 3 video ngắn 45 giây review chân thật theo 1 format ánh sáng cố định.',
  },
  {
    id: 'notion-automation-consultant',
    title: 'Thiết kế Hệ thống Notion, Google Sheets & Tự động hóa cho SME',
    category: 'Dịch vụ chuyên môn cao',
    primaryDimensions: ['logic', 'execution'],
    incomeRange: '12 – 30 triệu/tháng',
    startupCost: '0đ',
    channels: 'Facebook Group chủ shop · LinkedIn · Threads',
    whyItFits:
      'Hàng nghìn chủ shop online, spa và agency nhỏ tại Việt Nam đang quản lý đơn hàng và nhân sự cực kỳ lộn xộn. Bạn có đủ logic để dựng hệ thống chuẩn và đủ kỷ luật để bàn giao chạy mượt ngay.',
    weekOneAction:
      'Dựng 1 mẫu quản lý dòng tiền hoặc lịch hẹn cực gọn bằng Notion/Google Sheets, quay video màn hình 60 giây giới thiệu cách nó tiết kiệm 5 giờ/tuần và tặng bản demo cho 3 chủ shop.',
  },
  {
    id: 'ghostwriting-founder-content',
    title: 'Viết nội dung xây thương hiệu cá nhân (Ghostwriting) cho Founder',
    category: 'Viết lách & Tư duy nội dung',
    primaryDimensions: ['intrapersonal', 'creative'],
    incomeRange: '10 – 25 triệu/tháng',
    startupCost: '0đ',
    channels: 'LinkedIn · Facebook cá nhân · Giới thiệu 1-1',
    whyItFits:
      'Nhiều chủ doanh nghiệp và chuyên gia có kiến thức rất sâu nhưng không có thời gian hoặc không biết cách viết chạm cảm xúc. Khả năng thấu cảm giúp bạn bắt đúng giọng văn và biến câu chuyện của họ thành bài viết hút khách.',
    weekOneAction:
      'Viết lại 2 bài chia sẻ mẫu theo phong cách sâu sắc trên trang cá nhân, sau đó nhắn tin đề nghị viết thử miễn phí 1 bài cho 5 chủ doanh nghiệp nhỏ hoặc chuyên gia bạn đang theo dõi.',
  },
  {
    id: 'ecommerce-shop-ops',
    title: 'Vận hành & Tối ưu gian hàng Shopee / TikTok Shop (Part-time)',
    category: 'Thương mại điện tử',
    primaryDimensions: ['execution', 'intuition'],
    incomeRange: '9 – 22 triệu/tháng',
    startupCost: '0đ',
    channels: 'Group TMĐT Việt Nam · Kết nối xưởng/nhãn hàng',
    whyItFits:
      'Bạn vừa có sức bền bám sát vận hành mỗi ngày, vừa nhìn ra sản phẩm nào đang có lực mua tốt. Các nhãn hàng địa phương rất cần cộng tác viên nhận phí cố định + phần trăm doanh thu.',
    weekOneAction:
      'Phân tích miễn phí 1 gian hàng nhỏ đang bán chậm (ảnh bìa, tên sản phẩm, combo giá, đánh giá) thành file 1 trang PDF và gửi đề xuất hợp tác tối ưu thử trong 14 ngày.',
  },
  {
    id: 'coaching-mentoring-1on1',
    title: 'Cố vấn 1-1 & Đồng hành định hướng / kỹ năng (Coaching)',
    category: 'Tư vấn & Giáo dục cá nhân',
    primaryDimensions: ['intrapersonal', 'social'],
    incomeRange: '8 – 24 triệu/tháng',
    startupCost: '0đ',
    channels: 'Threads · Facebook cá nhân · Zalo OA',
    whyItFits:
      'Sự lắng nghe chân thành kết hợp với khả năng giao tiếp rõ ràng tạo ra sự tin cậy rất nhanh. Các bạn sinh viên, người mới đi làm hoặc người muốn chuyển ngành sẵn sàng chi trả cho 1 buổi gỡ rối rõ ràng.',
    weekOneAction:
      'Mở 5 suất trò chuyện gỡ rối 30 phút miễn phí đổi lấy nhận xét thật, sau đó đóng gói thành gói đồng hành 60 phút có bộ câu hỏi chuẩn hóa và tài liệu tổng kết gửi sau buổi.',
  },
  {
    id: 'landing-page-ui-design',
    title: 'Thiết kế Landing Page & Bộ nhận diện bán hàng chuyển đổi cao',
    category: 'Thiết kế ứng dụng',
    primaryDimensions: ['creative', 'logic'],
    incomeRange: '12 – 32 triệu/tháng',
    startupCost: '0đ (Figma / LadiPage / Canva)',
    channels: 'Facebook Group Marketing · Behance · Vlance',
    whyItFits:
      'Người biết làm đẹp thì nhiều, nhưng người vừa có thẩm mỹ vừa hiểu bố cục dẫn dắt khách bấm mua hàng lại cực hiếm. Đây là điểm giao vàng giữa Sáng tạo và Logic của bạn.',
    weekOneAction:
      'Thiết kế lại trang bán hàng của 1 thương hiệu thực tế theo góc nhìn tăng tỷ lệ chuyển đổi (Trước & Sau), đăng bài phân tích ngắn trên Facebook/Threads để hút khách hàng đầu tiên.',
  },
  {
    id: 'performance-ads-freelance',
    title: 'Chạy quảng cáo chuyển đổi & Tối ưu phễu Meta / TikTok Ads',
    category: 'Digital Marketing',
    primaryDimensions: ['logic', 'intuition'],
    incomeRange: '15 – 40 triệu/tháng',
    startupCost: '0đ',
    channels: 'Cộng đồng chủ Spa / F&B / Thời trang',
    whyItFits:
      'Khả năng đọc số liệu lạnh lùng kết hợp với trực giác chọn góc thông điệp đánh trúng khách hàng giúp bạn tối ưu ngân sách tốt hơn hẳn những người chỉ bấm nút chạy bài theo thói quen.',
    weekOneAction:
      'Chọn 1 ngành ngách (như spa, nha khoa, thời trang nội địa), chuẩn bị bộ khung đọc chỉ số và nhận quản lý ngân sách nhỏ 5 – 10 triệu/tháng cho 1 người quen để lấy số liệu thực chứng.',
  },
  {
    id: 'workshop-community-host',
    title: 'Tổ chức Workshop cuối tuần & Kết nối cộng đồng cùng sở thích',
    category: 'Trải nghiệm & Cộng đồng',
    primaryDimensions: ['social', 'execution'],
    incomeRange: '7 – 20 triệu/tháng',
    startupCost: '1 – 2 triệu (cọc địa điểm quán cà phê)',
    channels: 'Instagram · Threads · Facebook Event',
    whyItFits:
      'Giới trẻ tại Hà Nội, TP.HCM và Đà Nẵng cực kỳ thích các hoạt động giao lưu cuối tuần chất lượng (làm đồ thủ công, bàn luận sách, networking nghề nghiệp). Bạn đủ duyên dẫn dắt và đủ chắc tay để tổ chức chỉn chu.',
    weekOneAction:
      'Liên kết với 1 quán cà phê có không gian đẹp (đổi lại họ có doanh thu nước uống), mở thử buổi đầu quy mô 10 – 12 người với mức vé trải nghiệm 149.000đ.',
  },
  {
    id: 'b2b-connector-affiliate',
    title: 'Môi giới kết nối đối tác & Affiliate sản phẩm giá trị cao',
    category: 'Kinh doanh & Đối tác',
    primaryDimensions: ['social', 'intuition'],
    incomeRange: '12 – 45 triệu/tháng',
    startupCost: '0đ',
    channels: 'Mạng lưới cá nhân · LinkedIn · Zalo',
    whyItFits:
      'Bạn nhìn ra ai đang cần gì và ai có thể cung cấp giải pháp tốt nhất. Thay vì tự bỏ vốn sản xuất, bạn đứng ở vị trí cầu nối uy tín và nhận hoa hồng trên mỗi hợp đồng thành công.',
    weekOneAction:
      'Liệt kê 3 dịch vụ/sản phẩm chất lượng cao bạn thực sự tin dùng (phần mềm, khóa học, nguồn hàng, bất động sản cho thuê) và chủ động trao đổi cơ chế hoa hồng giới thiệu với nhà cung cấp.',
  },
  {
    id: 'visual-storytelling-micro-agency',
    title: 'Sản xuất Video ngắn & Kịch bản Reels/TikTok cho thương hiệu nhỏ',
    category: 'Sản xuất nội dung',
    primaryDimensions: ['creative', 'execution'],
    incomeRange: '10 – 26 triệu/tháng',
    startupCost: '0đ (điện thoại + CapCut)',
    channels: 'TikTok · Facebook · Chào hàng trực tiếp chủ quán',
    whyItFits:
      'Chủ quán cà phê, tiệm làm đẹp và shop thời trang rất cần video đều đặn mỗi tuần nhưng không có đội ngũ riêng. Bạn vừa có gu dựng hình thu hút, vừa đảm bảo giao đúng số lượng video mỗi tháng.',
    weekOneAction:
      'Quay dựng 2 video mẫu 30 giây cho 1 quán quen cực mượt, sau đó gửi kèm gói dịch vụ "8 video/tháng – trọn gói kịch bản & dựng" cho 10 thương hiệu địa phương.',
  },
  {
    id: 'mindful-journal-curator',
    title: 'Tác giả Newsletter / Bộ thẻ chiêm nghiệm & Nội dung chữa lành',
    category: 'Xuất bản độc lập',
    primaryDimensions: ['intrapersonal', 'intuition'],
    incomeRange: '6 – 18 triệu/tháng',
    startupCost: 'Dưới 500.000đ',
    channels: 'Substack · Threads · Shopee sản phẩm sáng tạo',
    whyItFits:
      'Sự kết hợp giữa chiều sâu nội tâm và trực giác bắt đúng tâm trạng thế hệ trẻ giúp bạn tạo ra những ấn phẩm (sổ tay câu hỏi, bộ thẻ phản chiếu, bài test tâm lý) cực dễ lan truyền tự nhiên.',
    weekOneAction:
      'Viết chuỗi 7 bài ngắn chạm đúng 1 chủ đề (chữa lành công sở, thoát burnout, hiểu bản thân tuổi 25) đăng đều trên Threads để gom 500 người đọc đầu tiên trước khi ra mắt bộ ấn phẩm số.',
  },
];

export const FUNNEL_TOPICS: FunnelTopicPreview[] = [
  {
    id: 'talent-sidehustle',
    title: 'Ưu thế tiềm ẩn & Nghề tay trái',
    hookHeadline: 'Điều bạn làm tốt nhất lúc rảnh rỗi có thể là mỏ vàng nghề tay trái của bạn.',
    priceLabel: '19.000đ',
    status: 'active',
    sampleQuestion:
      'Khi đối mặt với một bài toán mới vào cuối tuần, phản ứng tự nhiên đầu tiên của bạn là gì?',
    targetAudience: 'Gen Z, nhân viên văn phòng 22 – 34 tuổi muốn kiếm thêm nguồn thu nhập thứ hai',
    viralChannel: 'TikTok Reels (hook chọn sai ngành) · Threads (khoe thẻ căn cước năng lực)',
  },
  {
    id: 'ideal-city',
    title: 'Thành phố lý tưởng dành cho bạn',
    hookHeadline:
      'Tại sao có những người chuyển sang Đà Nẵng hay Đà Lạt thì cuộc đời bỗng hanh thông hẳn?',
    priceLabel: '15.000đ',
    status: 'template',
    sampleQuestion:
      'Một buổi sáng Chủ Nhật hoàn hảo với bạn là tiếng còi xe phố lớn, mùi cà phê sương lạnh hay tiếng sóng biển?',
    targetAudience: 'Người trẻ đang cân nhắc chuyển nơi sống, làm remote hoặc tìm môi trường hợp năng lượng',
    viralChannel: 'Threads & TikTok (so sánh Sài Gòn · Hà Nội · Đà Nẵng · Đà Lạt)',
  },
  {
    id: 'love-attachment',
    title: 'Phong cách gắn kết trong tình yêu',
    hookHeadline:
      'Bạn thuộc kiểu An toàn, Lo âu hay Né tránh — và vì sao bạn hay thu hút đúng một kiểu người?',
    priceLabel: '19.000đ',
    status: 'template',
    sampleQuestion:
      'Khi người ấy đột nhiên trả lời tin nhắn chậm hơn bình thường 3 tiếng, phản xạ bên trong bạn là gì?',
    targetAudience: 'Các bạn trẻ 18 – 30 tuổi quan tâm tâm lý tình cảm và độ hòa hợp cặp đôi',
    viralChannel: 'TikTok Story cặp đôi · Facebook Group tâm sự (tỷ lệ chia sẻ đôi cực cao)',
  },
  {
    id: 'burnout-index',
    title: 'Thang đo mức độ kiệt sức (Burnout)',
    hookHeadline:
      'Bạn đang thực sự lười biếng, hay hệ thần kinh của bạn đã báo động đỏ từ nhiều tháng nay?',
    priceLabel: '19.000đ',
    status: 'template',
    sampleQuestion:
      'Sáng thứ Hai mở mắt dậy, cảm giác rõ rệt nhất trong cơ thể bạn kéo dài bao lâu?',
    targetAudience: 'Dân văn phòng, freelancer đang chịu áp lực KPI và cần lộ trình hồi phục thực tế',
    viralChannel: 'Threads chia sẻ đêm khuya · LinkedIn / Facebook công sở',
  },
];
