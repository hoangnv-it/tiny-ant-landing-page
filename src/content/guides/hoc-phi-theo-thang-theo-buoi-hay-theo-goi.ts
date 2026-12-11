import type { ArticleContent } from '../types'

const article: ArticleContent = {
  lead: 'Thu học phí theo tháng, theo buổi hay theo gói buổi? Mỗi cách có cái lợi riêng, và chọn sai cách là nguồn gốc của rất nhiều cuộc nói chuyện khó xử với phụ huynh. Bài này so sánh ba cách thu phổ biến ở trung tâm học thêm vừa và nhỏ, chỉ ra lớp nào hợp với cách nào, và những quy định nên viết sẵn từ đầu để cuối tháng không phải giải thích lại.',
  body: [
    { h2: 'Ba cách thu học phí phổ biến' },
    {
      table: {
        caption: 'So sánh ba cách thu học phí ở trung tâm học thêm',
        head: ['Cách thu', 'Hợp với', 'Điểm mạnh', 'Điểm cần lưu ý'],
        rows: [
          ['Theo tháng', 'Lớp học đều mỗi tuần, lịch ổn định', 'Dễ tính, dễ nhắc, thu tiền đều', 'Phải quy định rõ chuyện nghỉ học, tháng có ít buổi'],
          ['Theo buổi', 'Lớp kèm, lớp học không đều, học sinh hay vắng', 'Công bằng: học bao nhiêu trả bấy nhiêu', 'Phải đếm buổi chính xác, số tiền mỗi tháng thay đổi'],
          ['Theo gói buổi', 'Khoá ngắn, lớp ôn thi, lớp năng khiếu', 'Thu trước, học sinh cam kết theo hết gói', 'Phải theo dõi số buổi còn lại của từng em'],
        ],
      },
    },
    { h2: 'Thu theo tháng: đơn giản nhất cho lớp học đều' },
    {
      p: 'Phần lớn lớp học thêm văn hoá học hai đến ba buổi mỗi tuần, lịch cố định cả năm. Với những lớp này, thu theo tháng là dễ nhất: mỗi tháng một số tiền, phụ huynh dễ nhớ, trung tâm dễ nhắc.',
    },
    {
      p: 'Cái khó nằm ở các trường hợp lẻ. Tháng có lễ Tết chỉ học được ít buổi thì sao? Con ốm nghỉ cả tuần có được trừ không? Học sinh vào lớp giữa tháng đóng bao nhiêu? Nếu không quy định trước, mỗi trường hợp lẻ thành một lần thương lượng.',
    },
    {
      ul: [
        'Quy định số buổi chuẩn của một tháng (ví dụ 8 hoặc 12 buổi).',
        'Buổi trung tâm nghỉ (giáo viên ốm, nghỉ lễ) thì dạy bù hay trừ tiền.',
        'Học sinh tự nghỉ thì không trừ tiền, hay được học bù vào lớp khác.',
        'Học sinh vào giữa tháng thì tính theo số buổi còn lại.',
      ],
    },
    { h2: 'Thu theo buổi: công bằng nhưng cần đếm chính xác' },
    {
      p: 'Thu theo buổi hợp với lớp kèm riêng, lớp nhóm nhỏ hoặc những học sinh lịch học không đều. Phụ huynh thấy công bằng vì con học bao nhiêu buổi thì trả bấy nhiêu.',
    },
    {
      p: 'Đổi lại, trung tâm phải điểm danh đầy đủ mọi buổi và cộng lại chính xác cuối tháng. Đây là chỗ sổ giấy hay sai nhất: một buổi quên ghi là một khoản tiền thiếu, hoặc một lần phụ huynh thắc mắc. Cần thống nhất thêm: buổi vắng có báo trước (vắng có phép) có tính tiền không.',
    },
    {
      note: 'Nếu thu theo buổi, hãy gửi phụ huynh danh sách các buổi con đã học kèm số tiền, không chỉ gửi tổng số. Phụ huynh tự đối chiếu được thì ít hỏi lại.',
    },
    { h2: 'Thu theo gói buổi: hợp với khoá ngắn và lớp ôn thi' },
    {
      p: 'Gói buổi là thu trước cho một số buổi nhất định, ví dụ gói 12 buổi hoặc 24 buổi. Cách này hợp với lớp ôn thi vào 10, khoá luyện đề, lớp năng khiếu: trung tâm có tiền trước để trả giáo viên, học sinh có động lực theo hết khoá.',
    },
    {
      p: 'Việc phải làm là theo dõi mỗi em còn bao nhiêu buổi trong gói, để nhắc gia hạn đúng lúc. Nên quy định rõ: gói có hạn dùng không, buổi trung tâm huỷ có được cộng lại vào gói không, và nghỉ quá nhiều thì có bảo lưu được không.',
    },
    { h2: 'Một trung tâm có thể dùng nhiều cách cùng lúc' },
    {
      p: 'Không cần chọn một cách cho cả trung tâm. Thực tế nhiều trung tâm nhỏ dùng song song: lớp văn hoá thu theo tháng, lớp kèm thu theo buổi, lớp ôn thi bán theo gói. Điều quan trọng là mỗi lớp chỉ một cách, ghi rõ ngay từ lúc phụ huynh ghi danh.',
    },
    {
      p: 'Ngoài học phí chính còn có các khoản thu lẻ: tiền sách, tiền tài liệu photo, phí thi thử. Hãy ghi chúng thành dòng riêng trên phiếu thu thay vì cộng gộp, để phụ huynh nhìn là hiểu.',
    },
    { h2: 'Những quy định nên viết sẵn từ đầu' },
    {
      ol: [
        'Cách thu của từng lớp: theo tháng, theo buổi hay theo gói.',
        'Hạn đóng học phí và cách đóng (tiền mặt, chuyển khoản với nội dung gì).',
        'Buổi trung tâm huỷ: dạy bù hay trừ tiền.',
        'Buổi học sinh vắng có phép: có tính tiền không.',
        'Giảm học phí cho anh chị em, cho học sinh đóng trước nhiều tháng (nếu có).',
        'Các khoản thu thêm ngoài học phí.',
      ],
    },
    {
      p: 'Gửi bản quy định cho phụ huynh khi con ghi danh. Khi có thắc mắc, chỉ cần gửi lại đúng mục đó. Một trang quy định rõ ràng tiết kiệm cho thầy cô hàng chục tin nhắn mỗi tháng.',
    },
    { h2: 'Khi nào nên dùng phần mềm' },
    {
      p: 'Với dưới 20 học sinh thu theo tháng, sổ tay hoặc Excel vẫn đủ. Khi trung tâm bắt đầu có lớp thu theo buổi, theo gói, cộng thêm vài lớp và vài giáo viên, việc đếm buổi và tính tiền bằng tay dễ sai và tốn thời gian. Lúc đó phần mềm lấy số buổi từ chính điểm danh để tính học phí sẽ giúp nhiều hơn là thêm một file Excel nữa.',
    },
  ],
  outro: {
    title: 'Tiny Ant giúp gì cho việc tính học phí',
    text: 'Trong Tiny Ant, mỗi lớp chọn thu theo tháng, theo buổi hoặc theo gói buổi, thêm khoản thu lẻ. Buổi bị huỷ thì chọn dạy bù hoặc trừ tiền, có tuỳ chọn trừ tiền buổi vắng có phép. Số buổi lấy từ điểm danh, có biên lai, tự động nhắc học phí và đối soát chuyển khoản.',
    links: ['/quan-ly-hoc-phi', '/diem-danh-hoc-sinh'],
  },
}

export default article
