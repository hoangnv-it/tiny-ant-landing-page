import type { FeatureContent } from '../types'

const page: FeatureContent = {
  path: '/tinh-luong-giao-vien',
  meta: {
    title: 'Phần mềm tính lương giáo viên theo buổi dạy | Tiny Ant',
    description:
      'Tính lương giáo viên và trợ giảng theo số buổi đã dạy: đơn giá từng người, cộng trừ, chốt kỳ, xuất Excel. Giáo viên tự xem lịch sử giảng dạy.',
  },
  crumb: 'Tính lương giáo viên',
  hero: {
    lesson: 'Lương giáo viên',
    title: 'Tính lương giáo viên và trợ giảng theo buổi dạy',
    lead: 'Cuối tháng, chủ trung tâm mở sổ đếm từng buổi mỗi giáo viên đã dạy, nhân đơn giá, cộng thêm buổi dạy thay, trừ buổi nghỉ. Giáo viên hỏi lại thì lại đếm lại. Tiny Ant tính lương từ chính những buổi đã điểm danh, giáo viên tự xem được phần của mình.',
    media: {
      kind: 'shot',
      name: 'payroll',
      alt: 'Bảng lương giáo viên trong Tiny Ant: số buổi đã dạy, đơn giá, khoản cộng trừ và tổng lương từng người',
    },
  },
  pains: {
    title: 'Tính lương bằng sổ: quen nhưng mất cả buổi',
    items: [
      'Đếm buổi dạy của từng giáo viên trong sổ điểm danh, dễ sót.',
      'Mỗi giáo viên, mỗi lớp một đơn giá, phải nhớ hoặc tra lại.',
      'Dạy thay, dạy bù, thưởng phạt ghi rải rác nhiều nơi.',
      'Giáo viên thắc mắc số buổi, chủ trung tâm lại phải đếm lại từ đầu.',
    ],
  },
  sections: [
    {
      id: 'luong-theo-buoi',
      title: 'Lương tính theo số buổi đã dạy',
      text: [
        'Mỗi buổi giáo viên dạy và điểm danh được ghi lại. Cuối kỳ, Tiny Ant cộng số buổi của từng người, nhân với đơn giá chủ trung tâm đặt.',
        'Lương của trợ giảng tính cùng cách, theo đơn giá riêng. Không phải đếm lại trong sổ.',
      ],
      points: ['Số buổi đã dạy × đơn giá.', 'Đơn giá riêng cho từng giáo viên, trợ giảng.'],
    },
    {
      id: 'cong-tru-chot-ky',
      title: 'Cộng, trừ, chốt kỳ và xuất Excel',
      text: [
        'Thêm khoản cộng (thưởng, phụ cấp) hoặc trừ cho từng người, ghi rõ lý do. Kiểm xong thì chốt kỳ để số liệu không bị sửa nhầm.',
        'Xuất bảng lương ra Excel để chuyển khoản hoặc lưu sổ sách của trung tâm.',
      ],
      points: ['Khoản cộng, trừ có ghi chú.', 'Chốt kỳ lương.', 'Xuất Excel.'],
    },
    {
      id: 'lich-su-giang-day',
      title: 'Giáo viên tự xem lịch sử giảng dạy',
      text: [
        'Mỗi giáo viên mở “Lịch sử giảng dạy” để xem mình đã dạy những buổi nào, lớp nào trong tháng và tiền lương tạm tính.',
        'Số liệu hai bên giống nhau vì cùng lấy từ các buổi đã điểm danh. Bớt những lần hỏi đi hỏi lại về số buổi.',
      ],
      media: {
        kind: 'shot',
        name: 'today',
        alt: 'Trang Hôm nay của giáo viên trong Tiny Ant: buổi dạy hôm nay và nút Điểm danh',
      },
    },
  ],
  howTo: {
    title: 'Tính lương với Tiny Ant',
    steps: [
      { title: 'Đặt đơn giá', text: 'Đặt đơn giá mỗi buổi cho từng giáo viên, trợ giảng.' },
      { title: 'Điểm danh mỗi buổi', text: 'Giáo viên điểm danh, buổi dạy được ghi lại tự động.' },
      { title: 'Kiểm và cộng trừ', text: 'Xem số buổi, thêm khoản cộng trừ nếu có.' },
      { title: 'Chốt kỳ, xuất Excel', text: 'Chốt bảng lương và xuất Excel để chi trả.' },
    ],
  },
  faq: {
    title: 'Hỏi đáp về tính lương giáo viên',
    items: [
      {
        q: 'Lương giáo viên tính thế nào?',
        a: 'Theo số buổi giáo viên đã dạy trong kỳ nhân với đơn giá chủ trung tâm đặt cho người đó, cộng trừ thêm nếu có.',
      },
      {
        q: 'Trợ giảng có tính lương được không?',
        a: 'Có. Trợ giảng có đơn giá riêng và được tính lương theo buổi như giáo viên.',
      },
      {
        q: 'Giáo viên có xem được lương của mình không?',
        a: 'Có. Giáo viên xem số buổi đã dạy và tiền lương tạm tính của mình trong “Lịch sử giảng dạy”, không xem được lương người khác.',
      },
      {
        q: 'Có xuất bảng lương ra Excel không?',
        a: 'Có. Chủ trung tâm xuất bảng lương ra Excel sau khi kiểm và chốt kỳ.',
      },
    ],
  },
  related: ['/xep-lich-day', '/quan-ly-hoc-phi'],
}

export default page
