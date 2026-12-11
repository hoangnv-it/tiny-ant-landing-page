import type { FeatureContent } from '../types'

const page: FeatureContent = {
  path: '/kho-bai-tap-co-san',
  meta: {
    title: 'Kho bài tập có sẵn Tiếng Anh, KHTN lớp 6 và 8 | Tiny Ant',
    description:
      'Bài tập có sẵn cho trung tâm học thêm: Tiếng Anh lớp 6, 8 ba mức, luyện theo Unit, chuyên đề 12 thì, Khoa học tự nhiên lớp 6, 8. Tự chấm, có giải thích.',
  },
  crumb: 'Kho bài có sẵn',
  hero: {
    lesson: 'Kho bài có sẵn',
    title: 'Kho bài tập có sẵn cho trung tâm học thêm',
    lead: 'Giao bài luyện thêm giữa các buổi học giúp học sinh tiến bộ nhanh, nhưng soạn đề tốn rất nhiều thời gian. Tiny Ant soạn sẵn bài Tiếng Anh và Khoa học tự nhiên bám chương trình sách giáo khoa. Thầy cô chọn bài, giao cho lớp, Tiny Ant chấm.',
    media: {
      kind: 'shot',
      name: 'practice',
      alt: 'Màn làm bài Tiếng Anh trong Tiny Ant: chọn nghĩa đúng của từ “channel”, chấm ngay và có giải thích',
    },
  },
  pains: {
    title: 'Tự soạn bài luyện: quen nhưng không đủ thời gian',
    items: [
      'Mỗi tối soạn đề cho nhiều lớp, nhiều trình độ.',
      'Bài photo phát ra, học sinh làm xong lại phải chấm tay.',
      'Muốn chia bài theo mức khó dễ nhưng không có thời gian.',
      'Đề ôn kiểm tra soạn vội, thiếu giải thích cho học sinh tự xem.',
    ],
  },
  sections: [
    {
      id: 'tieng-anh',
      title: 'Tiếng Anh lớp 6 và lớp 8: ba mức, theo từng Unit',
      text: [
        'Mỗi Unit có bộ đề ba mức: Cơ bản, Nâng cao và Chuyên sâu, để thầy cô giao đúng trình độ của lớp. Có Luyện nhanh theo từng Unit và đề ôn tổng hợp đi theo thứ tự đề kiểm tra trên lớp: phát âm, từ vựng và ngữ pháp, giao tiếp, đọc hiểu, viết.',
        'Thêm chuyên đề “12 thì trong Tiếng Anh” để ôn ngữ pháp theo chủ đề.',
      ],
      points: ['Bộ đề ba mức cho từng Unit.', 'Luyện nhanh theo Unit.', 'Đề ôn tổng hợp theo thứ tự đề trên lớp.', 'Chuyên đề 12 thì.'],
      media: { kind: 'art', name: 'mon-tieng-anh' },
    },
    {
      id: 'khoa-hoc-tu-nhien',
      title: 'Khoa học tự nhiên lớp 6 và lớp 8',
      text: [
        'Chuyên đề Khoa học tự nhiên đi theo từng bài trong sách. Lớp 8 học kì I có thêm 3 đề ôn theo mức để học sinh luyện trước khi kiểm tra.',
        'Đơn vị, kí hiệu viết đúng chuẩn sách giáo khoa. Phương án sai là những lỗi học sinh hay nhầm thật, để mỗi câu sai đều có điều đáng học.',
      ],
      points: ['Theo từng bài trong sách.', 'Lớp 8 học kì I có 3 đề ôn theo mức.'],
      media: { kind: 'art', name: 'mon-khtn' },
    },
    {
      id: 'luyen-kieu-cham',
      title: 'Luyện như chơi: chạm để trả lời, chấm ngay',
      text: [
        'Học sinh làm từng câu một, chạm để chọn đáp án, xếp từ thành câu hoặc chọn Đúng hay Sai. Trả lời xong là biết đúng sai, kèm giải thích tiếng Việt. Câu sai được làm lại cuối buổi.',
        'Bài dài tự chia thành các phần khoảng 4 phút, học sinh làm lúc nào cũng được mà không thấy nặng.',
      ],
      points: ['Chấm ngay, có giải thích tiếng Việt.', 'Câu sai làm lại cuối buổi.', 'Mỗi phần khoảng 4 phút.'],
    },
    {
      id: 'giao-cho-lop',
      title: 'Thêm vào thư viện, giao cho lớp, không tính thêm tiền',
      text: [
        'Thầy cô chọn bài có sẵn, thêm vào thư viện của mình, sửa lại nếu muốn rồi giao cho lớp với hạn nộp. Kết quả về bảng điểm của lớp như mọi bài khác.',
        'Kho bài có sẵn dùng được ở mọi mức giá, không tính thêm tiền. Tiny Ant đang bổ sung thêm môn và lớp khác.',
      ],
      media: {
        kind: 'shot',
        name: 'home',
        alt: 'Màn hình Hôm nay của học sinh trong Tiny Ant: bài Unit 7 Television cần làm hôm nay',
      },
    },
  ],
  howTo: {
    title: 'Giao bài có sẵn trong 4 bước',
    steps: [
      { title: 'Mở kho bài', text: 'Chọn môn, lớp và Unit hoặc chuyên đề cần giao.' },
      { title: 'Thêm vào thư viện', text: 'Thêm bài vào thư viện của mình, sửa lại nếu muốn.' },
      { title: 'Giao cho lớp', text: 'Đặt hạn nộp, học sinh thấy bài ngay trên điện thoại.' },
      { title: 'Xem kết quả', text: 'Tiny Ant chấm, điểm về bảng điểm của lớp.' },
    ],
  },
  faq: {
    title: 'Hỏi đáp về kho bài có sẵn',
    items: [
      {
        q: 'Kho bài có sẵn có tính thêm tiền không?',
        a: 'Không. Kho bài có sẵn dùng được ở mọi mức giá, không tính thêm tiền.',
      },
      {
        q: 'Hiện có những môn, lớp nào?',
        a: 'Tiếng Anh lớp 6 và lớp 8 (ba mức, theo từng Unit), chuyên đề 12 thì, và Khoa học tự nhiên lớp 6, lớp 8. Tiny Ant đang bổ sung thêm môn và lớp khác.',
      },
      {
        q: 'Thầy cô có sửa được bài có sẵn không?',
        a: 'Được. Thêm bài vào thư viện của mình rồi sửa cho hợp với lớp trước khi giao.',
      },
      {
        q: 'Học sinh có biết vì sao mình sai không?',
        a: 'Có. Câu nào cũng có giải thích tiếng Việt, hiện ngay sau khi học sinh trả lời.',
      },
    ],
  },
  related: ['/giao-bai-tap-online', '/hoc-sinh'],
}

export default page
