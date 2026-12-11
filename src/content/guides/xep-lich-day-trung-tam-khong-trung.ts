import type { ArticleContent } from '../types'

const article: ArticleContent = {
  lead: 'Trung tâm có ba phòng, năm giáo viên, mười lớp, mỗi lớp học hai ba buổi một tuần. Xếp lịch bằng bảng tính được một thời gian, rồi đến một tối hai lớp cùng đứng trước một cửa phòng. Bài này hướng dẫn cách xếp lịch dạy cho trung tâm nhiều phòng, nhiều giáo viên mà không trùng, theo thứ tự dùng được ngay cả với giấy bút.',
  body: [
    { h2: 'Vì sao lịch dạy hay bị trùng' },
    {
      p: 'Lịch của trung tâm học thêm có ba thứ phải khớp cùng lúc: giờ học, phòng học và giáo viên. Bảng tính thường chỉ thể hiện tốt một chiều, ví dụ theo lớp. Khi thêm một lớp mới, người xếp phải tự nhìn chéo sang lịch phòng và lịch giáo viên, và chỉ cần sót một ô là trùng.',
    },
    {
      p: 'Ngoài ra, lịch luôn thay đổi: lớp đổi giờ từ tuần sau, giáo viên bận một tối, phòng phải nhường cho buổi họp phụ huynh. Mỗi lần đổi là một lần dễ trùng.',
    },
    { h2: 'Bước 1: Liệt kê những gì cố định' },
    {
      ul: [
        'Danh sách phòng và sức chứa của từng phòng.',
        'Khung giờ học của trung tâm, ví dụ ca 17:30–19:00 và 19:15–20:45 các ngày trong tuần, thêm ca sáng chiều cuối tuần.',
        'Giờ rảnh của từng giáo viên (giáo viên trường thường chỉ rảnh buổi tối và cuối tuần).',
        'Số buổi mỗi tuần và độ dài buổi của từng lớp.',
      ],
    },
    {
      note: 'Chia giờ học thành các ca cố định giúp xếp lịch dễ hơn rất nhiều. Lớp nào cũng bắt đầu ở đầu ca thì không có chuyện lớp này lấn sang giờ lớp kia.',
    },
    { h2: 'Bước 2: Xếp lớp khó trước' },
    {
      p: 'Không xếp theo thứ tự lớp, mà xếp theo độ khó. Lớp nào có ít lựa chọn nhất thì xếp trước:',
    },
    {
      ol: [
        'Lớp có giáo viên ít giờ rảnh nhất.',
        'Lớp đông, cần phòng lớn nhất.',
        'Lớp học nhiều buổi mỗi tuần.',
        'Các lớp còn lại, lấp vào chỗ trống.',
      ],
    },
    {
      p: 'Khi xếp, mỗi buổi phải trả lời ba câu: phòng đó giờ đó còn trống không, giáo viên đó giờ đó còn rảnh không, học sinh của lớp có trùng lịch học trường không (ví dụ lớp 9 hay học thêm ở trường buổi chiều).',
    },
    { h2: 'Bước 3: Nhìn lịch theo ba chiều' },
    {
      p: 'Một lịch tốt phải xem được theo ba cách: theo phòng (tối thứ Ba phòng nào trống), theo giáo viên (cô Lan tuần này dạy những buổi nào) và theo ngày (hôm nay trung tâm có những lớp nào). Nếu dùng bảng tính, hãy làm ba trang và kiểm chéo sau mỗi lần thêm lớp.',
    },
    {
      table: {
        caption: 'Ví dụ lịch theo phòng của một buổi tối',
        head: ['Ca', 'Phòng 101', 'Phòng 102', 'Phòng 201'],
        rows: [
          ['17:30–19:00', 'Tiếng Anh 6A · Cô Mai', 'Tiếng Anh 4 · Cô Lan', 'Toán 7 · Thầy Hùng'],
          ['19:15–20:45', 'Trống', 'Tiếng Anh 8B · Cô Lan', 'Toán 9 · Thầy Hùng'],
        ],
      },
    },
    {
      p: 'Tô mỗi giáo viên một màu giúp nhìn ra ngay khi một người bị xếp hai chỗ cùng lúc.',
    },
    { h2: 'Bước 4: Đổi lịch có quy trình' },
    {
      ul: [
        'Đổi lịch cố định của lớp thì áp dụng từ một ngày cụ thể, các buổi trước đó giữ nguyên.',
        'Kiểm lại phòng và giáo viên ở giờ mới trước khi báo phụ huynh.',
        'Báo phụ huynh và giáo viên cùng lúc, bằng cùng một kênh.',
        'Buổi bị huỷ thì ghi rõ dạy bù vào hôm nào hay trừ tiền.',
      ],
    },
    { h2: 'Giữ lịch gọn khi trung tâm lớn dần' },
    {
      p: 'Mỗi học kỳ, rà lại lịch một lần: lớp nào ít học sinh có thể gộp, phòng nào bỏ trống nhiều ca, giáo viên nào đang dạy quá dày. Lịch gọn giúp tiết kiệm tiền thuê phòng và giữ giáo viên lâu hơn.',
    },
    { h2: 'Khi nào nên dùng phần mềm' },
    {
      p: 'Với một hai phòng và vài lớp, bảng tính vẫn ổn. Khi có từ ba phòng, nhiều giáo viên dạy chéo lớp và lịch đổi thường xuyên, việc kiểm chéo bằng mắt dễ sót. Phần mềm có lịch chung của cả trung tâm và tự báo khi trùng phòng hoặc trùng giáo viên sẽ bắt lỗi ngay lúc xếp, trước khi học sinh tới lớp.',
    },
  ],
  outro: {
    title: 'Tiny Ant giúp gì cho việc xếp lịch',
    text: 'Tiny Ant có lịch dạy cả trung tâm theo ngày và tuần, mỗi giáo viên một màu, có phòng học, báo ngay khi trùng phòng hoặc trùng giáo viên. Mỗi lớp có lịch cố định từng thứ, đổi giờ một lần là các buổi sau đổi theo, kèm bảng phân công giáo viên – lớp.',
    links: ['/xep-lich-day', '/tinh-luong-giao-vien'],
  },
}

export default article
