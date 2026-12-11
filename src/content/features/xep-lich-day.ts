import type { FeatureContent } from '../types'

const page: FeatureContent = {
  path: '/xep-lich-day',
  meta: {
    title: 'Phần mềm xếp lịch dạy, thời khoá biểu trung tâm | Tiny Ant',
    description:
      'Xếp lịch dạy cho trung tâm học thêm: lịch cả trung tâm theo ngày, tuần, phòng học, màu theo giáo viên, báo trùng lịch, lịch cố định và phân công giáo viên.',
  },
  crumb: 'Xếp lịch dạy',
  hero: {
    lesson: 'Lịch dạy',
    title: 'Xếp lịch dạy và phân công giáo viên cho trung tâm học thêm',
    lead: 'Trung tâm có vài phòng, vài giáo viên, mỗi lớp học hai ba buổi một tuần. Xếp bằng bảng tính thì chỉ đến lúc hai lớp cùng vào một phòng mới biết trùng. Tiny Ant cho chủ trung tâm một lịch dạy chung, mỗi giáo viên một màu, báo ngay khi trùng phòng hay trùng giáo viên.',
    media: {
      kind: 'shot',
      name: 'timetable',
      alt: 'Lịch dạy theo tuần của cả trung tâm trong Tiny Ant, mỗi giáo viên một màu, có tên phòng học',
    },
  },
  pains: {
    title: 'Xếp lịch bằng bảng tính: quen nhưng dễ trùng',
    items: [
      'Hai lớp cùng xếp vào một phòng, đến giờ học mới biết.',
      'Một giáo viên bị xếp dạy hai lớp cùng giờ.',
      'Đổi giờ một lớp phải sửa tay từng buổi còn lại của khoá.',
      'Giáo viên hỏi “tuần này em dạy những buổi nào?” lại phải gửi ảnh bảng tính.',
    ],
  },
  sections: [
    {
      id: 'lich-ca-trung-tam',
      title: 'Lịch dạy cả trung tâm theo ngày và tuần',
      text: [
        'Mọi buổi học của trung tâm nằm trên một lịch, xem theo ngày hoặc theo tuần. Mỗi giáo viên một màu, có chú thích để lọc nhanh lịch của từng người.',
        'Mỗi buổi ghi rõ lớp, giờ, phòng học và giáo viên. Chủ trung tâm nhìn một màn hình là biết tối nay phòng nào trống, ai đang dạy.',
      ],
      points: ['Xem theo ngày hoặc theo tuần.', 'Mỗi giáo viên một màu, lọc theo giáo viên.', 'Có phòng học cho từng buổi.'],
    },
    {
      id: 'bao-trung-lich',
      title: 'Báo ngay khi trùng phòng hoặc trùng giáo viên',
      text: [
        'Khi xếp một buổi vào phòng đã có lớp, hoặc cho giáo viên đang dạy lớp khác cùng giờ, Tiny Ant báo trùng ngay lúc xếp. Sửa trước khi học sinh tới, không phải xử lý tại chỗ.',
      ],
      points: ['Báo trùng phòng học.', 'Báo trùng giáo viên.'],
    },
    {
      id: 'lich-co-dinh',
      title: 'Lịch cố định từng thứ, đổi giờ một lần',
      text: [
        'Mỗi lớp có lịch cố định theo thứ trong tuần, ví dụ thứ Hai, Tư, Sáu lúc 17:30. Tiny Ant tạo sẵn các buổi học theo lịch đó.',
        'Lớp đổi giờ từ tuần sau? Sửa lịch cố định một lần, các buổi sau đổi theo. Buổi đã học vẫn giữ nguyên để tính học phí và lương cho đúng.',
      ],
    },
    {
      id: 'phan-cong-giao-vien',
      title: 'Bảng phân công giáo viên – lớp',
      text: [
        'Bảng phân công cho thấy giáo viên nào dạy lớp nào. Một lớp có thể có nhiều giáo viên và trợ giảng, mỗi người một tài khoản riêng.',
        'Giáo viên mở Tiny Ant là thấy lịch dạy của mình hôm nay và cả tuần, kèm nút điểm danh cho từng buổi.',
      ],
      points: ['Một lớp nhiều giáo viên, trợ giảng.', 'Giáo viên tự xem lịch dạy của mình.'],
      media: {
        kind: 'shot',
        name: 'today',
        alt: 'Trang Hôm nay của giáo viên trong Tiny Ant: buổi dạy hôm nay và nút Điểm danh',
      },
    },
  ],
  howTo: {
    title: 'Xếp lịch dạy với Tiny Ant',
    steps: [
      { title: 'Thêm phòng và giáo viên', text: 'Khai báo các phòng học và mời giáo viên vào trung tâm.' },
      { title: 'Đặt lịch cố định cho lớp', text: 'Chọn các thứ trong tuần, giờ học, phòng và giáo viên.' },
      { title: 'Xem lịch cả trung tâm', text: 'Kiểm tra theo ngày, theo tuần; Tiny Ant báo nếu trùng.' },
      { title: 'Đổi lịch khi cần', text: 'Sửa lịch cố định một lần, các buổi sau đổi theo.' },
    ],
  },
  faq: {
    title: 'Hỏi đáp về xếp lịch dạy',
    items: [
      {
        q: 'Tiny Ant có báo khi trùng lịch không?',
        a: 'Có. Tiny Ant báo ngay khi một phòng có hai lớp cùng giờ, hoặc một giáo viên bị xếp dạy hai lớp cùng giờ.',
      },
      {
        q: 'Lớp đổi giờ học thì có phải sửa từng buổi không?',
        a: 'Không. Sửa lịch cố định của lớp một lần, các buổi sau đổi theo. Buổi đã học được giữ nguyên.',
      },
      {
        q: 'Giáo viên có tự xem được lịch dạy của mình không?',
        a: 'Có. Mỗi giáo viên có tài khoản riêng, mở ra là thấy lịch dạy hôm nay và cả tuần của mình.',
      },
      {
        q: 'Một lớp có nhiều giáo viên được không?',
        a: 'Được. Một lớp có thể có nhiều giáo viên và trợ giảng. Bảng phân công cho thấy ai dạy lớp nào.',
      },
    ],
  },
  related: ['/tinh-luong-giao-vien', '/diem-danh-hoc-sinh'],
}

export default page
