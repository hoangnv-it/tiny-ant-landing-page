import type { FeatureContent } from '../types'

const page: FeatureContent = {
  path: '/hoc-sinh',
  meta: {
    title: 'App học tập cho học sinh lớp học thêm | Tiny Ant',
    description:
      'Tiny Ant giúp học sinh lớp học thêm học đều mỗi ngày: màn hình Hôm nay, nhiệm vụ 5 phút, chuỗi ngày học, huy hiệu, luyện câu sai, game từ vựng có phát âm.',
  },
  crumb: 'Dành cho học sinh',
  hero: {
    lesson: 'Học sinh',
    title: 'App học tập giúp học sinh lớp học thêm học đều mỗi ngày',
    lead: 'Học thêm chỉ hiệu quả khi con ôn bài đều giữa các buổi học. Nhưng nhiều em không biết hôm nay cần làm gì, ngại làm bài trên giấy, ôn không đúng chỗ còn yếu. Tiny Ant cho học sinh một màn hình “Hôm nay” rõ ràng, những nhiệm vụ ngắn và trò chơi nhỏ để việc học mỗi ngày nhẹ nhàng hơn.',
    media: {
      kind: 'shot',
      name: 'home',
      alt: 'Màn hình Hôm nay của học sinh trong Tiny Ant: lời chào, việc cần làm, chuỗi ngày học',
    },
  },
  pains: {
    title: 'Ôn bài ở nhà: con hay gặp khó ở đâu?',
    items: [
      'Không biết hôm nay có bài gì, hạn nộp khi nào.',
      'Ngại làm bài trên giấy, làm xong để quên trong cặp.',
      'Ôn lại cả bài thay vì ôn đúng những câu còn sai.',
      'Học một mình nên nhanh chán, khó giữ đều mỗi ngày.',
    ],
  },
  sections: [
    {
      id: 'man-hinh-hom-nay',
      title: 'Màn hình “Hôm nay”: biết ngay cần làm gì',
      text: [
        'Mở Tiny Ant là thấy màn hình “Hôm nay”: bài nào cần làm trước, hạn nộp khi nào. Mỗi ngày có nhiệm vụ 5 phút, đủ ngắn để con làm ngay mà không thấy nặng nề.',
        'Bài tập về nhà thầy cô giao hiện ngay ở đây, con không phải lục lại nhóm Zalo của lớp. Thêm Tiny Ant vào màn hình chính là dùng như app, có thông báo khi giáo viên nhắc làm bài.',
      ],
      points: ['Bài cần làm và hạn nộp.', 'Nhiệm vụ 5 phút mỗi ngày.'],
    },
    {
      id: 'luyen-kieu-cham',
      title: 'Mỗi màn một câu, chạm để trả lời, chấm ngay',
      text: [
        'Bài luyện hiện từng câu một. Con chạm để chọn đáp án, xếp từ thành câu, chọn Đúng hay Sai, gần như không phải gõ phím. Trả lời xong là biết đúng sai ngay, kèm giải thích tiếng Việt.',
        'Câu sai được đưa lại cuối buổi để làm lại. Bài dài tự chia thành các phần khoảng 4 phút, hợp với các em khó ngồi lâu.',
      ],
      points: ['Chạm để trả lời, ít phải gõ phím.', 'Chấm ngay, có giải thích tiếng Việt.', 'Mỗi phần khoảng 4 phút.'],
      media: {
        kind: 'shot',
        name: 'practice',
        alt: 'Màn làm bài trong Tiny Ant: chọn nghĩa đúng của từ “channel”, chấm ngay và có giải thích',
      },
    },
    {
      id: 'hanh-trinh-kien-nho',
      title: 'Hành trình Kiến Nhỏ: bản đồ học Tiếng Anh có cốt truyện',
      text: [
        'Con đi cùng Kiến Nhỏ qua từng chặng trên bản đồ, mỗi chặng là một phần của Unit trong sách Tiếng Anh. Qua chặng thì mở chặng mới, có sao và quà.',
        'Hiện có Hành trình cho lớp 6 và lớp 8, đang làm thêm các lớp khác.',
      ],
      media: {
        kind: 'shot',
        name: 'journey',
        alt: 'Bản đồ Hành trình Kiến Nhỏ trong Tiny Ant: các chặng học Tiếng Anh theo Unit',
      },
    },
    {
      id: 'nong-trai-ban-be',
      title: 'Nông trại kiến thức, rương báu và bạn bè',
      text: [
        'Học xong bài, con nhận hạt giống để trồng, tưới và thu hoạch trong Nông trại kiến thức. Mỗi ngày có thử thách mới và rương báu để mở.',
        'Con hẹn học cùng bạn, song đấu, chăm vườn chung và thi đua lớp đấu lớp. Giao diện tự đổi theo tuổi: lớp 1–5, lớp 6–9 và lớp 10–12.',
      ],
      points: ['Nông trại kiến thức.', 'Thử thách hôm nay, rương báu.', 'Hẹn học cùng, song đấu, lớp đấu lớp.'],
      media: {
        kind: 'shot',
        name: 'farm',
        alt: 'Nông trại kiến thức trong Tiny Ant: ô đất trồng cây bằng hạt giống nhận được khi học',
      },
    },
    {
      id: 'chuoi-ngay-huy-hieu',
      title: 'Chuỗi ngày học, huy hiệu và bảng xếp hạng cùng lớp',
      text: [
        'Học đều mỗi ngày thì chuỗi ngày học tăng lên. Làm tốt thì có huy hiệu và được khen thưởng. Học sinh đặt biệt danh của mình, xem bảng xếp hạng cùng lớp và ghi nhật ký học tập.',
        'Khi bố mẹ gửi lời khen, lời khen hiện thành banner động trên màn hình của con.',
      ],
      points: [
        'Chuỗi ngày học và huy hiệu.',
        'Biệt danh, bảng xếp hạng cùng lớp.',
        'Nhật ký học tập, khen thưởng khi làm tốt.',
      ],
      media: {
        kind: 'shot',
        name: 'friends',
        alt: 'Trang Bạn bè trong Tiny Ant: hẹn học cùng và thử thách của lớp',
      },
    },
    {
      id: 'luyen-cau-sai',
      title: 'Luyện lại câu sai, ôn từ vựng 5 phút',
      text: [
        'Câu nào làm sai được gom lại theo từng môn để luyện lại, thay vì ôn cả bài từ đầu. Với môn có từ vựng, học sinh ôn từ vựng 5 phút mỗi ngày.',
        'Học sinh cũng xem lại từng lần làm bài của mình. Nếu giáo viên cho phép, con được làm lại và xem đáp án.',
      ],
    },
    {
      id: 'game-tu-vung',
      title: 'Game từ vựng và thẻ phản xạ có phát âm',
      text: [
        'Ôn từ vựng bằng game: ghép chữ, bắn bóng bay, “Bắt người ngoài hành tinh”. Thẻ phản xạ có phát âm giúp con vừa nhớ nghĩa vừa nghe đúng cách đọc.',
      ],
      points: [
        'Ghép chữ.',
        'Bắn bóng bay.',
        '“Bắt người ngoài hành tinh”.',
        'Thẻ phản xạ có phát âm.',
      ],
    },
  ],
  howTo: {
    title: 'Học sinh bắt đầu thế nào',
    steps: [
      { title: 'Đăng nhập', text: 'Đăng nhập bằng mã QR trên phiếu trung tâm phát.' },
      { title: 'Mở “Hôm nay”', text: 'Xem bài cần làm và hạn nộp.' },
      { title: 'Làm nhiệm vụ 5 phút', text: 'Giữ chuỗi ngày học, nhận huy hiệu.' },
      { title: 'Luyện câu sai', text: 'Ôn lại đúng những câu còn sai theo từng môn.' },
    ],
  },
  faq: {
    title: 'Hỏi đáp dành cho học sinh',
    items: [
      {
        q: 'Học sinh dùng trên điện thoại của bố mẹ được không?',
        a: 'Được. Phụ huynh và con dùng chung một điện thoại, chuyển tài khoản bằng mã PIN.',
      },
      {
        q: 'Tiny Ant có game học tập không?',
        a: 'Có game từ vựng: ghép chữ, bắn bóng bay, “Bắt người ngoài hành tinh”, và thẻ phản xạ có phát âm.',
      },
      {
        q: 'Học sinh có biết mình làm sai ở đâu không?',
        a: 'Có. Học sinh xem lại từng lần làm bài và luyện lại câu sai theo từng môn. Giáo viên quyết định có cho xem đáp án hay không.',
      },
      {
        q: 'Bảng xếp hạng so với ai?',
        a: 'Bảng xếp hạng chỉ gồm các bạn cùng lớp.',
      },
    ],
  },
  related: ['/giao-bai-tap-online', '/bao-cao-phu-huynh'],
}

export default page
