import type { QuizVersion } from '../beta/contract';

export const betaQuiz: QuizVersion = {
  id: 'phong-cach-lam-viec',
  version: '1.0.0',
  questions: [
    {
      id: 'creative-onboarding',
      dimension: 'creative',
      prompt: 'Bạn được giao làm lại tờ hướng dẫn cho người mới vào nhóm. Với cùng một lượng thông tin, bạn muốn bắt đầu theo cách nào?',
      options: [
        { id: 'a', text: 'Giữ bố cục cũ và thêm ví dụ vào những chỗ người mới hay hỏi.', points: 2 },
        { id: 'b', text: 'Phác hai cách trình bày, như sơ đồ ngày đầu và chuỗi tình huống có lời giải.', points: 4 },
        { id: 'c', text: 'Cập nhật các bước và đường dẫn ngay trên mẫu nhóm đang dùng.', points: 1 },
        { id: 'd', text: 'Kể lại các bước qua một tình huống điển hình trong ngày đầu.', points: 3 },
      ],
    },
    {
      id: 'logic-inventory',
      dimension: 'logic',
      prompt: 'Số lượng vật tư trên bảng theo dõi chênh với số thực đếm. Bạn có thể dành 20 phút để tìm hiểu. Bạn sẽ dùng thời gian đó thế nào?',
      options: [
        { id: 'a', text: 'Đối chiếu lần lượt các lượt nhập, xuất và kiểm đếm từ lần khớp số gần nhất.', points: 4 },
        { id: 'b', text: 'Đếm lại những món lệch và ghi số thực để nhóm có căn cứ sử dụng.', points: 1 },
        { id: 'c', text: 'So thời điểm ghi nhận của vài món lệch để xem chúng có điểm chung nào.', points: 3 },
        { id: 'd', text: 'Kiểm tra lượt xuất gần nhất vì đó là giao dịch còn dễ xác nhận.', points: 2 },
      ],
    },
    {
      id: 'social-handover',
      dimension: 'social',
      prompt: 'Hai nhóm sẽ luân phiên trả lời cùng một hộp thư trong tuần tới. Bạn phụ trách buổi bàn giao. Bạn muốn mở đầu thế nào?',
      options: [
        { id: 'a', text: 'Đi qua danh sách việc và mời mọi người bổ sung bằng ghi chú sau buổi bàn giao.', points: 1 },
        { id: 'b', text: 'Mời mỗi nhóm nêu một tình huống cần bên kia hỗ trợ rồi cùng bàn cách chuyển tiếp.', points: 3 },
        { id: 'c', text: 'Trình bày các thay đổi chính và dành vài phút để mọi người đặt câu hỏi.', points: 2 },
        { id: 'd', text: 'Diễn thử lượt bàn giao với một thư giả định và hỏi mỗi nhóm cần biết gì.', points: 4 },
      ],
    },
    {
      id: 'intrapersonal-meeting',
      dimension: 'intrapersonal',
      prompt: 'Sau hai buổi họp định kỳ, bạn nhận ra mình ít lên tiếng dù đã chuẩn bị. Trước buổi tiếp theo, bạn muốn làm gì?',
      options: [
        { id: 'a', text: 'Nhớ lại lúc định lên tiếng và ghi điều khiến mình chần chừ.', points: 3 },
        { id: 'b', text: 'Đọc trước nội dung họp và ghi một ý mình thấy thoải mái khi chia sẻ.', points: 2 },
        { id: 'c', text: 'So một lần nói thoải mái với một lần ngập ngừng để tìm điều đã tác động đến mình.', points: 4 },
        { id: 'd', text: 'Gửi ý kiến đã chuẩn bị vào tài liệu chung trước giờ họp.', points: 1 },
      ],
    },
    {
      id: 'execution-archive',
      dimension: 'execution',
      prompt: 'Nhóm đã thống nhất quy tắc đặt tên cho tài liệu dùng chung. Bạn phụ trách áp dụng cho ba thư mục trong tuần này. Bạn sẽ bắt đầu thế nào?',
      options: [
        { id: 'a', text: 'Làm thư mục được dùng nhiều nhất trước rồi ước lượng thời gian cho hai thư mục còn lại.', points: 2 },
        { id: 'b', text: 'Chia ba thư mục theo ngày, đánh dấu phần đã làm để biết bắt đầu lại từ đâu.', points: 4 },
        { id: 'c', text: 'Đặt lịch một buổi để xử lý cả ba thư mục liền mạch.', points: 1 },
        { id: 'd', text: 'Chia việc thành hai buổi và để lại danh sách các tệp cần kiểm tra ở buổi sau.', points: 3 },
      ],
    },
    {
      id: 'intuition-service-hours',
      dimension: 'intuition',
      prompt: 'Trong tuần, vài người hỏi liệu có thể nhận tài liệu sau giờ làm. Nhóm chưa biết đây là nhu cầu nhất thời hay sẽ lặp lại. Bạn muốn đề xuất gì?',
      options: [
        { id: 'a', text: 'Liên hệ các lượt hỏi với lịch làm việc và thời điểm nhận tài liệu để chọn một khung giờ thử.', points: 4 },
        { id: 'b', text: 'Gửi lại khung giờ hiện có và hẹn xem xét trong đợt cập nhật lịch tiếp theo.', points: 1 },
        { id: 'c', text: 'Đề xuất thử một buổi nhận muộn vào ngày có nhiều người hỏi nhất.', points: 3 },
        { id: 'd', text: 'Ghi lại khung giờ được hỏi để trao đổi khi có thêm yêu cầu tương tự.', points: 2 },
      ],
    },
    {
      id: 'creative-workshop',
      dimension: 'creative',
      prompt: 'Nhóm có 15 phút trong buổi sinh hoạt nội bộ để giới thiệu cách phân loại yêu cầu. Bạn muốn dùng khoảng thời gian đó thế nào?',
      options: [
        { id: 'a', text: 'Trình bày từng nhóm yêu cầu theo tài liệu đang dùng và dành thời gian hỏi đáp.', points: 1 },
        { id: 'b', text: 'Mở đầu bằng câu chuyện một yêu cầu đi qua nhiều người rồi để cả nhóm chọn đường đi tiếp.', points: 3 },
        { id: 'c', text: 'Giữ phần trình bày quen thuộc và thêm một ví dụ cho mỗi nhóm yêu cầu.', points: 2 },
        { id: 'd', text: 'Đổi phần trình bày thành bài xếp thẻ, rồi mời nhóm tự giải thích các cách phân loại khác nhau.', points: 4 },
      ],
    },
    {
      id: 'logic-registrations',
      dimension: 'logic',
      prompt: 'Hai bản danh sách đăng ký của cùng một buổi hướng dẫn cho tổng số khác nhau. Cả hai đều có thời điểm cập nhật và mã đăng ký. Bạn sẽ kiểm tra thế nào?',
      options: [
        { id: 'a', text: 'Lọc các mã chỉ có ở một bên rồi kiểm tra thời điểm chúng được ghi nhận.', points: 3 },
        { id: 'b', text: 'Kiểm tra một vài mã ở cuối danh sách để xem cập nhật gần nhất đã vào đủ chưa.', points: 2 },
        { id: 'c', text: 'Đưa hai bản về cùng mốc cập nhật rồi đối chiếu mã thiếu và mã trùng.', points: 4 },
        { id: 'd', text: 'Dùng tạm bản cập nhật gần hơn và ghi chú phần chênh để người đọc biết.', points: 1 },
      ],
    },
    {
      id: 'social-shared-space',
      dimension: 'social',
      prompt: 'Hai ca làm dùng chung một bàn soạn hàng và phải thống nhất cách để lại bàn cuối ca. Bạn có thể trao đổi với cả hai ca. Bạn muốn làm gì?',
      options: [
        { id: 'a', text: 'Gửi một cách sắp xếp dự kiến để mỗi ca cho biết chỗ nào khó áp dụng.', points: 2 },
        { id: 'b', text: 'Mời hai ca cùng thử bàn giao tại chỗ và nói rõ họ cần gì khi bắt đầu.', points: 4 },
        { id: 'c', text: 'Treo sơ đồ vị trí đồ dùng tại bàn và mời mọi người ghi lại vướng mắc trong tuần.', points: 1 },
        { id: 'd', text: 'Hỏi từng ca về những món cần có sẵn rồi gửi lại các nhu cầu để hai bên góp ý.', points: 3 },
      ],
    },
    {
      id: 'intrapersonal-pace',
      dimension: 'intrapersonal',
      prompt: 'Trong vài buổi trực gần đây, bạn có hôm vào việc rất dễ, có hôm khó tập trung dù lượng việc tương đương. Khi sắp ca tuần sau, bạn muốn dựa vào đâu?',
      options: [
        { id: 'a', text: 'Nhìn lại những hôm dễ và khó tập trung để xem nhịp làm việc nào hợp với mình.', points: 4 },
        { id: 'b', text: 'Chọn các ca ít trùng với những việc đã có lịch trong tuần.', points: 1 },
        { id: 'c', text: 'Nhớ lại điều gì đã giúp mình vào việc dễ hơn trong buổi trực gần nhất.', points: 3 },
        { id: 'd', text: 'Chọn khung giờ mà mình thấy dễ bắt nhịp nhất lúc này.', points: 2 },
      ],
    },
    {
      id: 'execution-checklist',
      dimension: 'execution',
      prompt: 'Mỗi thứ Sáu, bạn gom cập nhật từ ba đầu mối để chuẩn bị buổi giao ban. Việc này sẽ lặp lại trong tháng tới. Bạn muốn tổ chức ra sao?',
      options: [
        { id: 'a', text: 'Dành một khung giờ vào thứ Sáu để liên hệ ba đầu mối và tổng hợp trong một lượt.', points: 1 },
        { id: 'b', text: 'Đặt lịch nhắc giữa tuần và chốt tài liệu theo cùng một mẫu vào thứ Sáu.', points: 3 },
        { id: 'c', text: 'Gom cập nhật khi từng người gửi và dùng lịch thứ Sáu để rà phần còn thiếu.', points: 2 },
        { id: 'd', text: 'Dùng một danh sách theo tuần có hạn gửi cho từng đầu mối và đánh dấu mục cần nhắc lại.', points: 4 },
      ],
    },
    {
      id: 'intuition-help-requests',
      dimension: 'intuition',
      prompt: 'Sau khi nhóm đổi biểu mẫu, bạn nghe vài người từ các bộ phận khác nhau hỏi về mục người nhận. Bạn muốn xử lý những câu hỏi đầu tiên thế nào?',
      options: [
        { id: 'a', text: 'Xem các câu hỏi đến từ những bước nào và phác một ví dụ ở bước có vẻ vướng nhất.', points: 3 },
        { id: 'b', text: 'Gom các cách hiểu khác nhau để có thêm thông tin khi nhóm rà biểu mẫu.', points: 2 },
        { id: 'c', text: 'Từ các câu hỏi, dự đoán nhóm nào dễ vướng tiếp và nhờ họ thử điền một mẫu.', points: 4 },
        { id: 'd', text: 'Trả lời từng câu dựa trên quy ước hiện tại để mọi người hoàn tất biểu mẫu.', points: 1 },
      ],
    },
  ],
  profiles: {
    creative: {
      title: 'Thử cách trình bày mới',
      tagline: 'Tìm thêm cách để một nội dung quen thuộc dễ tiếp cận hơn.',
      description: 'Trong bài này, bạn thường chọn đổi hình thức hoặc góc nhìn khi cần truyền đạt nội dung. Hãy quan sát xem thói quen đó xuất hiện rõ nhất với loại việc nào.',
      action: 'Lấy một hướng dẫn ngắn bạn hay dùng, phác một cách trình bày khác và nhờ một người dùng thử để xem họ tìm thông tin nhanh đến đâu.',
    },
    logic: {
      title: 'Tìm nguyên nhân từ dữ liệu',
      tagline: 'Đối chiếu từng phần để hiểu vì sao có chênh lệch.',
      description: 'Trong bài này, bạn thường chọn so các dấu vết có thể kiểm tra khi gặp số liệu lệch. Cách đó có thể giúp bạn phát hiện một giả định đang ảnh hưởng đến kết luận.',
      action: 'Chọn một chênh lệch nhỏ trong công việc. Ghi hai nguyên nhân có thể xảy ra và thực hiện một phép đối chiếu để phân biệt chúng.',
    },
    social: {
      title: 'Giúp các bên hiểu nhau',
      tagline: 'Tạo cơ hội để mỗi người nói rõ điều mình cần từ người khác.',
      description: 'Trong bài này, bạn thường chọn tạo dịp để các bên cùng trao đổi về một việc cụ thể. Điều đó có thể giúp nhóm nhận ra những nhu cầu dễ bị bỏ sót khi bàn giao.',
      action: 'Ở lần phối hợp tiếp theo, hỏi người nhận cần gì để bắt đầu và chốt lại một điều hai bên thống nhất.',
    },
    intrapersonal: {
      title: 'Quan sát cách mình làm việc',
      tagline: 'Dùng những trải nghiệm gần đây để nhận ra điều kiện hợp với mình.',
      description: 'Trong bài này, bạn thường chọn nhìn lại phản ứng của mình trong những hoàn cảnh cụ thể. Việc so hai trải nghiệm có thể gợi ra một thay đổi nhỏ để thử.',
      action: 'Ghi lại hai lúc bạn bắt nhịp với công việc theo hai cách khác nhau. Chọn một điều kiện bạn có thể điều chỉnh ở lần tới.',
    },
    execution: {
      title: 'Giữ nhịp cho việc đã chốt',
      tagline: 'Chia việc thành các bước có thể theo dõi và tiếp tục.',
      description: 'Trong bài này, bạn thường chọn đặt mốc và lưu dấu tiến độ cho việc đã thống nhất. Cách đó có thể giúp bạn tiếp tục công việc kể cả khi phải đổi lịch.',
      action: 'Chia một việc trong tuần thành hai chặng, đặt mốc kiểm tra và để lại ghi chú về bước tiếp theo sau mỗi chặng.',
    },
    intuition: {
      title: 'Thử hướng mới từ dấu hiệu sớm',
      tagline: 'Nối những dấu hiệu ban đầu để chọn một giả định đáng thử.',
      description: 'Trong bài này, bạn thường chọn xem vài dấu hiệu rời rạc có thể báo trước nhu cầu nào. Một thử nghiệm nhỏ có thể giúp bạn cập nhật nhận định khi có thêm thông tin.',
      action: 'Ghi hai dấu hiệu bạn vừa gặp, nêu điều bạn nghĩ có thể lặp lại và chọn một cách quan sát để kiểm tra trong tuần.',
    },
  },
  tiedProfile: {
    title: 'Nhiều cách làm cùng nổi bật',
    tagline: 'Có từ hai khía cạnh cùng đạt điểm cao nhất trong bài này.',
    description: 'Các khía cạnh đồng điểm là những gợi ý để nhìn lại cách bạn làm việc. Bạn có thể dùng ví dụ gần đây để xem mỗi cách phù hợp trong hoàn cảnh nào.',
    action: 'Chọn hai khía cạnh đồng điểm và nhớ lại một việc gần đây cho mỗi khía cạnh. Ghi điều kiện nào khiến cách làm đó phù hợp.',
  },
  offerSample: {
    title: 'Báo cáo mẫu · Bảy ngày thử một cách làm việc',
    summary: 'Ví dụ minh họa cho người muốn thử cách tìm nguyên nhân từ dữ liệu. Trong một tuần, chọn một chênh lệch nhỏ từng gặp khi làm việc và ghi lại điều bạn học được sau một lần đối chiếu. Bài trắc nghiệm dùng để tự nhìn lại cách làm việc.',
    days: [
      'Ngày 1. Chọn một chênh lệch cụ thể, chẳng hạn số yêu cầu đã xử lý trên hai bảng tổng hợp.',
      'Ngày 2. Ghi mốc thời gian và cách mỗi bảng tính một yêu cầu đã xử lý.',
      'Ngày 3. Viết hai nguyên nhân có thể giải thích phần chênh và chọn một nguyên nhân để kiểm tra trước.',
      'Ngày 4. So một nhóm nhỏ yêu cầu giữa hai bảng theo cùng mốc thời gian.',
      'Ngày 5. Ghi điều phép so sánh cho thấy và câu hỏi còn bỏ ngỏ.',
      'Ngày 6. Trao đổi với một đồng nghiệp về một thay đổi nhỏ cho lần tổng hợp sau.',
      'Ngày 7. Chọn một bước muốn giữ lại và ghi khi nào bạn sẽ dùng lại bước đó.',
    ],
  },
};
