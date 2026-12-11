import type { ArticleContent } from '../types'

const article: ArticleContent = {
  lead: 'Lương giáo viên là khoản chi lớn nhất của trung tâm học thêm, và cũng là chỗ dễ mất lòng nhất nếu tính sai một buổi. Bài này hướng dẫn cách tính lương giáo viên dạy thêm theo buổi: chọn đơn giá, đếm buổi sao cho hai bên cùng khớp, xử lý dạy thay, dạy bù, trợ giảng, kèm một mẫu bảng lương để dùng ngay.',
  body: [
    { h2: 'Vì sao nên trả lương theo buổi' },
    {
      p: 'Ở trung tâm vừa và nhỏ, giáo viên thường là giáo viên trường dạy thêm buổi tối hoặc sinh viên, dạy một vài lớp mỗi tuần. Trả lương theo buổi dạy là cách phổ biến vì rõ ràng: dạy bao nhiêu buổi nhận bấy nhiêu, lớp tăng thêm buổi thì lương tăng theo.',
    },
    {
      p: 'Một số trung tâm trả theo phần trăm học phí của lớp. Cách này khuyến khích giáo viên giữ học sinh, nhưng thu nhập của giáo viên lên xuống theo sĩ số và trung tâm phải công khai học phí từng lớp. Với trung tâm mới, trả theo buổi thường dễ bắt đầu hơn.',
    },
    { h2: 'Bước 1: Đặt đơn giá rõ ràng cho từng người' },
    {
      ul: [
        'Đơn giá mỗi buổi cho từng giáo viên, có thể khác nhau theo kinh nghiệm hoặc theo lớp (lớp ôn thi, lớp đông học sinh).',
        'Đơn giá riêng cho trợ giảng.',
        'Buổi dài hơn bình thường (ví dụ 2 tiếng thay vì 1,5 tiếng) tính thế nào.',
        'Có phụ cấp nào không: đi lại, soạn đề, chấm bài thi thử.',
      ],
    },
    {
      note: 'Viết đơn giá vào thoả thuận với giáo viên ngay từ đầu. Khi tăng đơn giá, ghi rõ áp dụng từ tháng nào.',
    },
    { h2: 'Bước 2: Đếm buổi từ một nguồn duy nhất' },
    {
      p: 'Tranh cãi về lương gần như luôn bắt đầu từ chuyện số buổi: trung tâm đếm 15, giáo viên nhớ 16. Cách tránh là chỉ dùng một nguồn để đếm, và nguồn tốt nhất là điểm danh: buổi nào giáo viên đã điểm danh thì buổi đó đã dạy.',
    },
    {
      p: 'Nếu điểm danh trên sổ giấy, hãy để giáo viên ký tên vào sổ mỗi buổi. Nếu dùng phần mềm, buổi dạy được ghi lại theo người điểm danh, và giáo viên tự xem được danh sách buổi của mình trong tháng.',
    },
    { h2: 'Bước 3: Xử lý dạy thay, dạy bù, buổi huỷ' },
    {
      table: {
        caption: 'Cách tính lương cho các trường hợp thường gặp',
        head: ['Trường hợp', 'Cách tính gợi ý'],
        rows: [
          ['Giáo viên A nghỉ, B dạy thay', 'Buổi đó tính cho B theo đơn giá của B'],
          ['Dạy bù buổi đã huỷ', 'Tính như buổi bình thường cho người dạy bù'],
          ['Trung tâm huỷ buổi (nghỉ lễ, mất điện)', 'Không tính; báo giáo viên trước'],
          ['Lớp có giáo viên và trợ giảng', 'Mỗi người tính theo đơn giá riêng'],
          ['Buổi học thử có thêm học sinh mới', 'Tính như buổi bình thường, có thể thêm thưởng nếu em ghi danh'],
        ],
      },
    },
    { h2: 'Bước 4: Cộng, trừ và chốt kỳ' },
    {
      p: 'Sau khi có số buổi, thêm các khoản cộng (thưởng, phụ cấp) và khoản trừ (đến muộn nhiều lần, tạm ứng) cho từng người, kèm lý do. Gửi bảng cho giáo viên kiểm trước ngày trả lương một hai ngày. Khi cả hai bên đã đồng ý thì chốt kỳ, không sửa nữa; phát sinh sau thì đưa vào kỳ sau.',
    },
    { h2: 'Mẫu bảng lương theo buổi' },
    {
      table: {
        caption: 'Mẫu bảng lương giáo viên theo buổi trong một tháng',
        head: ['Giáo viên', 'Số buổi', 'Đơn giá', 'Cộng / trừ', 'Thực nhận'],
        rows: [
          ['Cô Lan (giáo viên)', '24', '250.000', '+200.000 (soạn đề)', '6.200.000'],
          ['Thầy Hùng (giáo viên)', '18', '300.000', '0', '5.400.000'],
          ['Ngọc (trợ giảng)', '20', '120.000', '−120.000 (nghỉ không báo)', '2.280.000'],
        ],
      },
    },
    {
      p: 'Số liệu trên chỉ là ví dụ. Điều quan trọng là bảng nào cũng có đủ năm cột: ai, bao nhiêu buổi, đơn giá, cộng trừ có lý do, và số thực nhận.',
    },
    { h2: 'Những lỗi hay gặp' },
    {
      ul: [
        'Đếm buổi từ trí nhớ hoặc từ tin nhắn thay vì từ điểm danh.',
        'Không ghi lại ai dạy thay, cuối tháng không nhớ buổi đó của ai.',
        'Đổi đơn giá giữa tháng mà không ghi ngày áp dụng.',
        'Không cho giáo viên xem trước, đến ngày trả lương mới phát hiện sai.',
      ],
    },
    { h2: 'Khi nào nên dùng phần mềm' },
    {
      p: 'Với hai ba giáo viên, một bảng Excel và sổ điểm danh có chữ ký là đủ. Khi trung tâm có từ năm giáo viên, có trợ giảng, có dạy thay thường xuyên, việc đếm buổi bằng tay mất cả buổi mỗi tháng. Phần mềm lấy số buổi từ chính điểm danh giúp hai bên luôn nhìn cùng một con số.',
    },
  ],
  outro: {
    title: 'Tiny Ant giúp gì cho việc tính lương',
    text: 'Tiny Ant tính lương giáo viên và trợ giảng theo số buổi đã dạy nhân đơn giá từng người, thêm khoản cộng trừ, chốt kỳ và xuất Excel. Giáo viên tự xem lịch sử giảng dạy và tiền lương tạm tính của mình.',
    links: ['/tinh-luong-giao-vien', '/xep-lich-day'],
  },
}

export default article
