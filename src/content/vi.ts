// Mọi chữ hiển thị trên trang nằm ở đây (và trong src/content/features, src/content/guides).
// Không viết chữ cứng trong component.

export const contact = {
  phone: '0906490974',
  phoneDisplay: '0906 490 974',
  email: 'contact@tinyant.app',
  responseTime: 'Chúng tôi phản hồi đăng ký dùng thử trong 1 ngày làm việc.',
  // Zalo theo số điện thoại liên hệ
  zaloUrl: 'https://zalo.me/0906490974',
  zaloCta: 'Nhắn Zalo',
  newTab: '(mở trong tab mới)',
}

export const site = {
  name: 'Tiny Ant',
  homeLabel: 'Tiny Ant – về trang chủ',
  // Domain chính thức: canonical, Open Graph, sitemap, JSON-LD
  url: 'https://tinyant.app',
  ogImageAlt: 'Tiny Ant – phần mềm quản lý lớp học thêm: điểm danh, giao bài, báo phụ huynh',
  description:
    'Phần mềm quản lý lớp học thêm và quản lý trung tâm: điểm danh, giao bài, báo phụ huynh, theo dõi học phí.',
}

// Mục tiêu của nút "Đăng ký dùng thử": pop-up đăng ký
export const demoAnchor = '/#dang-ky'

// Các trang con: dùng cho menu, footer, link "liên quan". Nội dung từng trang: src/content/features/*.ts
export const featurePages = [
  {
    href: '/quan-ly-hoc-phi',
    label: 'Quản lý học phí',
    desc: 'Theo tháng, theo buổi hoặc gói buổi; biên lai, nhắc, đối soát.',
  },
  {
    href: '/xep-lich-day',
    label: 'Xếp lịch dạy',
    desc: 'Lịch cả trung tâm theo ngày, tuần; phòng học; báo trùng lịch.',
  },
  {
    href: '/tinh-luong-giao-vien',
    label: 'Tính lương giáo viên',
    desc: 'Lương theo buổi dạy cho giáo viên, trợ giảng; xuất Excel.',
  },
  {
    href: '/kiem-tra-dau-vao',
    label: 'Tuyển sinh & kiểm tra đầu vào',
    desc: 'Link thi thử tự chấm, hẹn học thử, chăm sóc học viên tiềm năng.',
  },
  {
    href: '/diem-danh-hoc-sinh',
    label: 'Điểm danh học sinh',
    desc: 'Điểm danh nhanh, báo vắng tức thì, buổi học bù, phiếu mã QR.',
  },
  {
    href: '/giao-bai-tap-online',
    label: 'Giao bài tập online',
    desc: 'Bài có hạn nộp, tự chấm, bài nộp bằng ảnh, bảng điểm lớp.',
  },
  {
    href: '/kho-bai-tap-co-san',
    label: 'Kho bài có sẵn',
    desc: 'Tiếng Anh, Khoa học tự nhiên lớp 6 và 8, soạn sẵn, tự chấm.',
  },
  {
    href: '/bao-cao-phu-huynh',
    label: 'Báo cáo phụ huynh',
    desc: 'Báo vắng, tóm tắt buổi tối, báo cáo tuần, nhận xét tháng.',
  },
] as const
export const audiencePages = [
  {
    href: '/hoc-sinh',
    label: 'Dành cho học sinh',
    desc: 'Hành trình Kiến Nhỏ, Nông trại, bạn bè, luyện bài kiểu chạm.',
  },
  {
    href: '/nha-truong',
    label: 'Dành cho nhà trường',
    desc: 'Giao bài, chấm bài tự động, bảng điểm cho giáo viên trường.',
  },
] as const
export const pageLinks: readonly { href: string; label: string; desc: string }[] = [
  ...featurePages,
  ...audiencePages,
]
export const pricingPath = '/bang-gia'
export const privacyPath = '/chinh-sach-bao-mat'
export const guidesPath = '/huong-dan'

// Chữ dùng chung của các trang con
export const subpage = {
  breadcrumbLabel: 'Bạn đang ở',
  home: 'Trang chủ',
  painsLesson: 'Có quen không?',
  howToLesson: 'Cách dùng',
  relatedLesson: 'Xem thêm',
  relatedTitle: 'Tính năng liên quan',
  faqLesson: 'Câu hỏi thường gặp',
}

export const nav = {
  label: 'Điều hướng chính',
  // Menu thả xuống: các trang tính năng (featurePages)
  featuresLabel: 'Tính năng',
  links: [
    { href: '/bang-gia', label: 'Bảng giá' },
    { href: '/huong-dan', label: 'Hướng dẫn' },
    { href: '/#faq', label: 'Câu hỏi thường gặp' },
  ],
  demoCta: 'Đăng ký dùng thử miễn phí',
  // Chữ ngắn cho nút header trên màn hẹp (< 640px)
  demoCtaShort: 'Dùng thử miễn phí',
  menuOpen: 'Mở menu',
  menuClose: 'Đóng menu',
}

export const footer = {
  about:
    'Phần mềm quản lý trung tâm và lớp học thêm: tuyển sinh, điểm danh, giao bài, học phí, báo phụ huynh.',
  label: 'Liên kết cuối trang',
  // Footer có link tới mọi trang của site
  columns: [
    {
      title: 'Tính năng',
      links: featurePages.map(({ href, label }) => ({ href, label })),
    },
    {
      title: 'Dành cho',
      links: [
        { href: '/', label: 'Trung tâm học thêm' },
        { href: '/bao-cao-phu-huynh', label: 'Phụ huynh' },
        { href: '/hoc-sinh', label: 'Học sinh' },
        { href: '/nha-truong', label: 'Nhà trường' },
      ],
    },
    {
      title: 'Hướng dẫn',
      links: [
        { href: '/huong-dan', label: 'Tất cả hướng dẫn' },
        { href: '/huong-dan/quan-ly-hoc-phi-lop-hoc-them', label: 'Quản lý học phí' },
        { href: '/huong-dan/bai-kiem-tra-dau-vao-trung-tam', label: 'Bài kiểm tra đầu vào' },
        { href: '/huong-dan/bao-cao-phu-huynh-hang-tuan', label: 'Báo cáo phụ huynh' },
        { href: '/huong-dan/hoc-phi-theo-thang-theo-buoi-hay-theo-goi', label: 'Học phí theo buổi, theo gói' },
        { href: '/huong-dan/cach-tinh-luong-giao-vien-day-them', label: 'Tính lương giáo viên' },
        { href: '/huong-dan/xep-lich-day-trung-tam-khong-trung', label: 'Xếp lịch dạy không trùng' },
      ],
    },
    {
      title: 'Tìm hiểu',
      links: [
        { href: '/bang-gia', label: 'Bảng giá' },
        { href: '/#bat-dau', label: 'Bắt đầu trong 3 bước' },
        { href: '/#faq', label: 'Câu hỏi thường gặp' },
        { href: '/chinh-sach-bao-mat', label: 'Chính sách bảo mật' },
      ],
    },
  ],
  contactTitle: 'Liên hệ',
  phoneLabel: 'Điện thoại',
  emailLabel: 'Email',
  copyright: '© 2026 Tiny Ant. Bảo lưu mọi quyền.',
  backToTop: 'Lên đầu trang',
}

// [CẦN XÁC NHẬN: video giới thiệu]. Để trống thì nút "Xem cách hoạt động" bị ẩn
// (là hằng số riêng để khi trống, code hộp video bị loại khỏi bundle).
export const heroVideoUrl: string = ''

export const home = {
  meta: {
    // ~60 / 140–155 ký tự
    title: 'Phần mềm quản lý trung tâm, lớp học thêm vừa và nhỏ | Tiny Ant',
    description:
      'Tiny Ant là phần mềm quản lý trung tâm và lớp học thêm: tuyển sinh, xếp lịch dạy, điểm danh, giao bài, học phí, lương giáo viên, báo phụ huynh.',
  },
  hero: {
    eyebrow: 'Phần mềm quản lý trung tâm học thêm',
    // Dòng cuối tô màu brand
    titleLines: ['Quản lý trung tâm học thêm', 'trên điện thoại: tuyển sinh,'],
    titleAccent: 'điểm danh, học phí, báo phụ huynh.',
    lead: 'Tiny Ant dành cho trung tâm học thêm vừa và nhỏ. Tuyển sinh, xếp lịch dạy, điểm danh, giao bài, thu học phí, tính lương giáo viên và báo cáo cho phụ huynh ở cùng một chỗ, kèm kho bài Tiếng Anh, KHTN soạn sẵn.',
    primaryCta: 'Đăng ký dùng thử miễn phí',
    secondaryCta: 'Xem cách hoạt động',
    videoClose: 'Đóng video',
    points: ['Dùng thử miễn phí 1 tháng', 'Không cần tải app', 'Điện thoại và máy tính'],
    note: 'Chạy trên trình duyệt. Thêm vào màn hình chính là dùng như app, không cần tải từ App Store hay CH Play.',
    overviewAlt:
      'Màn hình Tổng quan trung tâm trong Tiny Ant: số học viên, học phí đã thu, việc cần xử lý hôm nay và phễu tuyển sinh',
    phoneAlt:
      'Màn hình Hôm nay của học sinh trong Tiny Ant: lời chào, chuỗi ngày học và bài cần làm trước',
    // Nhãn nổi trên ảnh: số lấy đúng từ ảnh chụp dữ liệu giả (overview.png, home.png)
    callouts: [
      { icon: 'groups', text: '86 học viên đang học' },
      { icon: 'bolt', text: '12 ngày học liên tiếp' },
    ],
  },

  problems: {
    eyebrow: 'Có quen không?',
    title: 'Những việc làm trung tâm mệt nhất',
    items: [
      { icon: 'editNote', tone: 'brand', text: 'Điểm danh bằng sổ giấy, cuối tháng ngồi cộng tay từng lớp.' },
      { icon: 'calendar', tone: 'info', text: 'Xếp lịch dạy bằng bảng tính, trùng phòng, trùng giáo viên mới biết.' },
      { icon: 'payments', tone: 'info', text: 'Cuối tháng đếm buổi dạy để tính lương cho từng giáo viên.' },
      { icon: 'chat', tone: 'success', text: 'Con vắng, có bài mới, sắp đến hạn nộp: lại nhắn Zalo từng phụ huynh.' },
      { icon: 'receipt', tone: 'sun', text: 'Đến kỳ học phí phải nhắc từng nhà, rồi dò sao kê xem ai đã đóng.' },
      { icon: 'menuBook', tone: 'brand', text: 'Muốn giao thêm bài luyện tập mà không có thời gian soạn.' },
    ],
    conclusion: 'Tiny Ant gom tất cả vào một chỗ. Xem vòng đời một học viên bên dưới.',
  },

  beforeAfter: {
    eyebrow: 'Trước và sau',
    title: 'Trước và sau khi dùng Tiny Ant',
    caption: 'So sánh công việc của trung tâm trước và sau khi dùng Tiny Ant',
    head: ['Việc', 'Trước đây', 'Với Tiny Ant'],
    rows: [
      ['Điểm danh', 'Sổ giấy, cuối tháng cộng tay', 'Điểm danh nhanh trên điện thoại ngay trong buổi học'],
      ['Báo vắng', 'Gọi hoặc nhắn từng phụ huynh', 'Phụ huynh nhận báo vắng tức thì, và tự báo khi con nghỉ'],
      ['Lịch dạy', 'Bảng tính, trùng phòng mới biết', 'Lịch cả trung tâm theo ngày, tuần; báo ngay khi trùng phòng, trùng giáo viên'],
      ['Giao và thu bài', 'Gửi ảnh qua Zalo, dò xem em nào chưa nộp', 'Giao bài có hạn nộp, biết ngay ai chưa nộp, bài kiểm tra tự chấm'],
      ['Thu và nhắc học phí', 'Nhắn nhắc từng nhà, ghi tay vào sổ', 'Học phí theo tháng, theo buổi hoặc gói buổi; biên lai, tự động nhắc'],
      ['Đối soát chuyển khoản', 'Dò sao kê ngân hàng từng dòng', 'Đối soát sao kê chuyển khoản với học phí'],
      ['Lương giáo viên', 'Đếm buổi trong sổ, cộng tay', 'Tự tính theo buổi đã dạy, xuất Excel; giáo viên tự xem lịch sử giảng dạy'],
      ['Báo cáo phụ huynh', 'Đến buổi họp phụ huynh mới biết con học thế nào', 'Tóm tắt mỗi tối, báo cáo hằng tuần và nhận xét tháng'],
    ],
  },

  lifecycle: {
    eyebrow: 'Vòng đời một học viên',
    title: 'Vòng đời một học viên tại trung tâm',
    lead: 'Từ lúc phụ huynh hỏi thăm tới khi con học đều mỗi tuần, Tiny Ant đi cùng trung tâm ở từng bước.',
    railLabel: 'Các bước trong vòng đời học viên',
    blocks: [
      {
        id: 'tuyen-sinh',
        step: 'Bước 1 · Tuyển sinh',
        title: 'Tuyển sinh: thi thử xếp lớp, học thử, ghi danh',
        points: [
          'Gửi phụ huynh link thi thử xếp lớp. Con làm bài online, không cần tài khoản, hết giờ tự nộp.',
          'Tự chấm thang điểm 10, xếp trình độ theo khung điểm trung tâm tự đặt.',
          'Hẹn học thử vào một buổi học thật, giáo viên nhận xét ngay trong buổi.',
          'Chăm sóc học viên tiềm năng: hẹn ngày gọi lại, ghi chú, theo dõi Quan tâm → Học thử → Ghi danh.',
        ],
        media: {
          kind: 'shot',
          name: 'students',
          alt: 'Danh sách học viên học thử trong Tiny Ant: điểm thi thử, trình độ, buổi học thử đã hẹn và nút Ghi danh',
        },
        callouts: [
          { icon: 'quiz', text: 'Thi thử: 8,5/10 · Nâng cao' },
          { icon: 'event', text: 'Học thử 17:30 Thứ 7, 12/12' },
        ],
        links: [{ href: '/kiem-tra-dau-vao', label: 'Xem chi tiết: tuyển sinh và kiểm tra đầu vào' }],
      },
      {
        id: 'van-hanh-lop',
        step: 'Bước 2 · Vận hành lớp',
        title: 'Vận hành lớp: điểm danh, giao bài, chấm bài',
        points: [
          'Lịch cố định từng thứ trong tuần. Đổi giờ thì các buổi sau đổi theo.',
          'Điểm danh nhanh trên điện thoại. Huỷ buổi thì phụ huynh nhận báo ngay, có buổi học bù.',
          'Giao bài có hạn nộp, biết em nào chưa nộp. Bài kiểm tra tự chấm, bài nộp bằng ảnh thì giáo viên chấm tay.',
          'Bảng điểm của lớp. Hết khoá thì đóng lớp hoặc nhân bản sang khoá mới.',
        ],
        media: {
          kind: 'shot',
          name: 'today',
          alt: 'Trang Hôm nay của giáo viên trong Tiny Ant: buổi dạy hôm nay, nút Điểm danh, bài đến hạn còn em chưa nộp',
        },
        callouts: [
          { icon: 'checkCircle', text: 'Đã điểm danh đủ' },
          { icon: 'assignment', text: '9/14 em đã nộp bài' },
        ],
        links: [
          { href: '/diem-danh-hoc-sinh', label: 'Xem chi tiết: điểm danh' },
          { href: '/giao-bai-tap-online', label: 'Xem chi tiết: giao bài tập' },
        ],
      },
      {
        id: 'hoc-phi',
        step: 'Bước 3 · Học phí',
        title: 'Học phí: thu, nhắc, đối soát chuyển khoản',
        points: [
          'Học phí theo tháng, theo buổi hoặc theo gói buổi, thêm khoản thu lẻ như tiền sách.',
          'Huỷ buổi thì chọn dạy bù hoặc trừ tiền. Trung tâm muốn thì trừ cả tiền buổi vắng có phép.',
          'Có biên lai thu tiền và tự động nhắc học phí, thầy cô không phải nhắn từng nhà.',
          'Đối soát sao kê chuyển khoản với học phí, biết ngay ai đã đóng.',
        ],
        media: {
          kind: 'shot',
          name: 'fees',
          alt: 'Màn hình Học phí trong Tiny Ant: danh sách phiếu thu theo tháng, theo buổi, theo gói và trạng thái đã đóng',
        },
        callouts: [
          { icon: 'payments', text: 'Đã thu 9.483.000đ' },
          { icon: 'receipt', text: 'Còn nợ 3.202.000đ' },
        ],
        links: [{ href: '/quan-ly-hoc-phi', label: 'Xem chi tiết: quản lý học phí' }],
      },
      {
        id: 'giao-vien',
        step: 'Bước 4 · Giáo viên',
        title: 'Giáo viên: lịch dạy không trùng, lương tự tính',
        points: [
          'Lịch dạy cả trung tâm theo ngày và tuần, mỗi giáo viên một màu, có phòng học.',
          'Báo ngay khi trùng phòng hoặc trùng giáo viên.',
          'Bảng phân công giáo viên – lớp. Một lớp có thể có nhiều giáo viên và trợ giảng.',
          'Lương tính theo số buổi đã dạy, cộng trừ, chốt kỳ, xuất Excel. Giáo viên tự xem lịch sử giảng dạy.',
        ],
        media: {
          kind: 'shot',
          name: 'timetable',
          alt: 'Lịch dạy theo tuần của cả trung tâm trong Tiny Ant, mỗi giáo viên một màu, có phòng học',
        },
        callouts: [
          { icon: 'calendar', text: 'Tuần này: 21 giờ, 14 buổi' },
          { icon: 'groups', text: '5 giáo viên, mỗi người một màu' },
        ],
        links: [
          { href: '/xep-lich-day', label: 'Xem chi tiết: xếp lịch dạy' },
          { href: '/tinh-luong-giao-vien', label: 'Xem chi tiết: tính lương giáo viên' },
        ],
      },
      {
        id: 'phu-huynh',
        step: 'Bước 5 · Phụ huynh',
        title: 'Phụ huynh: biết con học thế nào mà không cần hỏi',
        points: [
          'Báo vắng tức thì, tóm tắt buổi tối, báo cáo học tập hằng tuần và nhận xét tháng.',
          'Xem bài tập, điểm, lịch học theo giờ và học phí của con.',
          'Hộp thông báo gom mọi tin của trung tâm, không trôi như tin nhắn.',
          'Phụ huynh và con dùng chung một điện thoại, chuyển tài khoản bằng mã PIN.',
        ],
        media: {
          kind: 'shot',
          name: 'parent',
          alt: 'Màn hình tổng quan của phụ huynh trong Tiny Ant: việc cần chú ý, lịch học hôm nay, kết quả tuần này',
        },
        callouts: [
          { icon: 'checkCircle', text: 'Không có gì cần lo' },
          { icon: 'chart', text: 'Điểm trung bình tuần: 9' },
        ],
        links: [{ href: '/bao-cao-phu-huynh', label: 'Xem chi tiết: báo cáo phụ huynh' }],
      },
      {
        id: 'hoc-sinh',
        step: 'Bước 6 · Học sinh',
        title: 'Học sinh: có động lực học mỗi ngày',
        points: [
          'Màn hình “Hôm nay” cho biết hôm nay cần làm gì.',
          'Mỗi màn một câu, chạm để trả lời, chấm ngay. Bài dài tự chia thành phần khoảng 4 phút.',
          'Hành trình Kiến Nhỏ, Nông trại kiến thức, rương báu và thử thách mỗi ngày.',
          'Hẹn học cùng bạn, song đấu và thi đua lớp đấu lớp.',
        ],
        media: {
          kind: 'shot',
          name: 'home',
          alt: 'Màn hình Hôm nay của học sinh trong Tiny Ant: việc cần làm, chuỗi ngày học, mục tiêu tuần',
        },
        callouts: [
          { icon: 'assignment', text: '3 việc cần làm hôm nay' },
          { icon: 'chart', text: 'Mục tiêu tuần: 56%' },
        ],
        links: [{ href: '/hoc-sinh', label: 'Xem chi tiết: dành cho học sinh' }],
      },
      {
        id: 'chu-trung-tam',
        step: 'Bước 7 · Chủ trung tâm',
        title: 'Chủ trung tâm: nhìn toàn cảnh trên một màn hình',
        points: [
          'Tổng quan trung tâm: học viên, học phí, biểu đồ 6 tháng và việc cần xử lý hôm nay.',
          'Mỗi giáo viên có tài khoản riêng. Chủ trung tâm tự chọn giáo vụ, có nhật ký thao tác.',
          'Nhập danh sách học viên, giáo viên từ Excel theo file mẫu; xuất Excel khi cần.',
          'Ẩn những mục menu trung tâm không dùng cho màn hình gọn hơn.',
        ],
        media: {
          kind: 'shot',
          name: 'overview',
          alt: 'Màn hình Tổng quan trung tâm trong Tiny Ant: số học viên, học phí, việc cần xử lý và phễu tuyển sinh',
        },
        callouts: [
          { icon: 'chart', text: 'Tỷ lệ thu học phí 74%' },
          { icon: 'bolt', text: '4 việc cần xử lý' },
        ],
        links: [{ href: '/bang-gia', label: 'Xem bảng giá' }],
      },
    ],
  },

  library: {
    eyebrow: 'Kho bài có sẵn',
    title: 'Có sẵn bài để giao, không phải soạn từ đầu',
    lead: 'Tiny Ant soạn sẵn bài bám chương trình sách giáo khoa. Giáo viên thêm vào thư viện của mình rồi giao cho lớp, bài nào cũng tự chấm.',
    cards: [
      {
        art: 'mon-tieng-anh',
        title: 'Tiếng Anh lớp 6 và lớp 8',
        points: [
          'Bộ đề 3 mức: Cơ bản, Nâng cao, Chuyên sâu.',
          'Luyện nhanh theo từng Unit, đề ôn tổng hợp theo thứ tự đề trên lớp.',
          'Chuyên đề “12 thì trong Tiếng Anh”.',
        ],
      },
      {
        art: 'mon-khtn',
        title: 'Khoa học tự nhiên lớp 6 và lớp 8',
        points: [
          'Chuyên đề theo từng bài, câu nào cũng có giải thích.',
          'Lớp 8 học kì I có 3 đề ôn theo mức.',
          'Đơn vị, kí hiệu đúng chuẩn sách giáo khoa.',
        ],
      },
    ],
    practiceTitle: 'Luyện như chơi',
    practiceText:
      'Mỗi màn một câu, chạm để trả lời, có giải thích tiếng Việt. Câu sai làm lại cuối buổi, bài dài tự chia phần khoảng 4 phút.',
    practiceAlt:
      'Màn làm bài Tiếng Anh trong Tiny Ant: chọn nghĩa đúng của từ “channel”, chấm ngay và có giải thích',
    note: 'Đang bổ sung thêm môn và lớp khác. Kho bài có sẵn không tính thêm tiền.',
    link: 'Xem kho bài có sẵn',
  },

  students: {
    eyebrow: 'Học sinh',
    title: 'Học như chơi, mỗi ngày một chút',
    lead: 'Bài của trung tâm thành nhiệm vụ mỗi ngày. Học xong có quà, có bạn cùng học. Giao diện tự đổi theo tuổi: lớp 1–5, 6–9 và 10–12.',
    cards: [
      {
        shot: 'journey',
        title: 'Hành trình Kiến Nhỏ',
        text: 'Bản đồ học Tiếng Anh có cốt truyện, đi qua từng Unit. Hiện có lớp 6 và lớp 8.',
        alt: 'Bản đồ Hành trình Kiến Nhỏ trong Tiny Ant: các chặng học Tiếng Anh theo Unit',
      },
      {
        shot: 'farm',
        title: 'Nông trại kiến thức',
        text: 'Học xong được hạt giống, trồng, tưới rồi thu hoạch.',
        alt: 'Nông trại kiến thức trong Tiny Ant: ô đất trồng cây, hạt giống nhận được khi học',
      },
      {
        shot: 'friends',
        title: 'Bạn bè',
        text: 'Hẹn học cùng, song đấu, vườn chung và lớp đấu lớp.',
        alt: 'Trang Bạn bè trong Tiny Ant: hẹn học cùng, thử thách của lớp',
      },
    ],
    rewardsLabel: 'Còn có',
    // art: hình vật thưởng của app; không có hình thì icon (Chuỗi ngày học)
    rewards: [
      { art: 'vat-ruong-vang', label: 'Rương báu' },
      { art: 'vat-sao', label: 'Thử thách hôm nay' },
      { icon: 'bolt', label: 'Chuỗi ngày học' },
      { art: 'vat-cup', label: 'Huy hiệu' },
    ],
    link: 'Xem Tiny Ant cho học sinh',
  },

  steps: {
    eyebrow: 'Dễ bắt đầu',
    title: 'Bắt đầu trong 3 bước',
    items: [
      {
        icon: 'call',
        title: 'Đăng ký dùng thử',
        // Đúng quy trình hiện tại: để lại SĐT, Tiny Ant gọi lại
        text: 'Để lại số điện thoại, Tiny Ant gọi lại trong 1 ngày làm việc.',
      },
      {
        icon: 'table',
        title: 'Thiết lập lớp học',
        text: 'Thêm lớp, nhập học sinh và giáo viên từ Excel theo file mẫu.',
      },
      {
        icon: 'rocket',
        title: 'Bắt đầu sử dụng',
        text: 'Thẻ “Bắt đầu với Tiny Ant” chỉ từng việc cần làm, ngay trên trình duyệt.',
      },
    ],
  },

  // Chỉ hiện khi đã có cảm nhận thật (SHOW_TESTIMONIALS trong src/sections/Testimonials.tsx)
  testimonials: {
    eyebrow: 'Cảm nhận',
    title: 'Trung tâm nói gì về Tiny Ant',
    items: [
      {
        quote: '[[TODO: cảm nhận thật của trung tâm đang dùng, có sự đồng ý]]',
        name: '[[TODO: tên người nói]]',
        center: '[[TODO: tên trung tâm]]',
      },
    ],
  },

  pricing: {
    eyebrow: 'Bảng giá',
    title: 'Giá theo mỗi học sinh',
    lead: 'Trung tâm trả theo số học sinh đang học mỗi tháng, đông học sinh thì giá mỗi em thấp hơn. Mức nào cũng đủ tính năng, kể cả kho bài có sẵn. Dùng thử miễn phí 1 tháng trước khi đăng ký.',
    link: 'Xem bảng giá chi tiết',
  },

  schools: {
    eyebrow: 'Nhà trường',
    title: 'Giáo viên trường cũng dùng được',
    text: 'Giáo viên trường dùng Tiny Ant để giao bài, thu bài và chấm bài cho cả lớp, có bài kiểm tra tự chấm, bảng điểm và bộ đề có sẵn theo chương trình.',
    link: 'Xem Tiny Ant cho nhà trường',
  },

  faq: {
    eyebrow: 'Hỏi đáp',
    title: 'Câu hỏi thường gặp',
    items: [
      {
        q: 'Tiny Ant có phù hợp với trung tâm nhỏ không?',
        a: 'Có. Tiny Ant tính tiền theo số học sinh đang học: 39.000 đồng mỗi học sinh mỗi tháng nếu trung tâm có dưới 100 học sinh. Lớp nhỏ chỉ trả cho số học sinh thật, không phải trả cho phần không dùng tới.',
      },
      {
        q: 'Học phí theo buổi hoặc theo gói buổi được không?',
        a: 'Được. Mỗi lớp chọn thu theo tháng, theo buổi hoặc theo gói buổi, thêm được khoản thu lẻ. Buổi bị huỷ thì chọn dạy bù hoặc trừ tiền; trung tâm cũng có thể trừ tiền buổi vắng có phép.',
      },
      {
        q: 'Tiny Ant có tính lương giáo viên không?',
        a: 'Có. Lương giáo viên và trợ giảng tính theo số buổi đã dạy nhân đơn giá, cộng trừ được, chốt kỳ và xuất Excel. Giáo viên tự xem lịch sử giảng dạy của mình.',
      },
      {
        q: 'Có bài tập sẵn hay phải tự soạn?',
        a: 'Có sẵn. Tiny Ant soạn sẵn bài Tiếng Anh lớp 6 và lớp 8 (3 mức, theo từng Unit), chuyên đề 12 thì, và Khoa học tự nhiên lớp 6, lớp 8. Giáo viên thêm vào thư viện rồi giao cho lớp, không tính thêm tiền. Trung tâm vẫn tự soạn bài riêng được.',
      },
      {
        q: 'Phụ huynh có cần cài app không?',
        a: 'Không cần tải từ App Store hay CH Play. Phụ huynh mở Tiny Ant trên trình duyệt, chỉ cần thêm vào màn hình chính là dùng như app, có thông báo.',
      },
      {
        q: 'Phụ huynh không rành công nghệ có dùng được không?',
        a: 'Được. Phụ huynh mở Tiny Ant như mở một trang web. Báo vắng, tóm tắt buổi tối và báo cáo hằng tuần tự gửi tới. Nếu con và phụ huynh dùng chung một điện thoại, chỉ cần chuyển tài khoản bằng mã PIN.',
      },
      {
        q: 'Có nhắc học phí tự động không?',
        a: 'Có. Tiny Ant tự động nhắc học phí, có biên lai thu tiền và đối soát được sao kê chuyển khoản ngân hàng với học phí.',
      },
      {
        q: 'Học sinh làm bài thi thử có cần tài khoản không?',
        a: 'Không cần. Trung tâm gửi link thi thử, học sinh làm bài online ngay. Mỗi link chỉ nộp được một lần và hết hạn sau 14 ngày.',
      },
      {
        q: 'Chuyển từ Excel sang Tiny Ant có khó không?',
        a: 'Không khó. Thầy cô nhập danh sách học sinh, giáo viên từ file Excel theo file mẫu, rồi in phiếu đăng nhập bằng mã QR cho từng em.',
      },
      {
        q: 'Giáo viên part-time có tài khoản riêng không?',
        a: 'Có. Mỗi giáo viên có tài khoản riêng, và một lớp có thể có nhiều giáo viên, trợ giảng cùng dạy.',
      },
      {
        q: 'Gặp lỗi khi dùng thì báo ai?',
        a: 'Trong app có mục “Báo lỗi & góp ý”, gửi thẳng cho đội Tiny Ant. Cần gấp thì gọi hoặc nhắn Zalo 0906 490 974.',
      },
      {
        q: 'Tôi có thể dùng thử trước khi đăng ký không?',
        a: 'Có. Tiny Ant cho dùng thử miễn phí 1 tháng. Anh/chị đăng ký dùng thử ngay bên cạnh, chúng tôi liên hệ trong 1 ngày làm việc để hướng dẫn bắt đầu.',
      },
    ],
  },

  cta: {
    titleLines: ['Bắt đầu với Tiny Ant', 'ngay trong tuần này'],
    lead: 'Đăng ký dùng thử miễn phí 1 tháng. Tiny Ant gọi lại trong 1 ngày làm việc để hướng dẫn thầy cô bắt đầu.',
    button: 'Đăng ký dùng thử miễn phí ngay',
    // Khi trình duyệt tắt JavaScript (pop-up không dùng được)
    noJs: 'Để đăng ký dùng thử, thầy cô gọi',
    noJsOr: 'hoặc email',
    note: 'Đội ngũ Tiny Ant sẽ liên hệ trong 1 ngày làm việc.',
  },
} as const

// 4 mức giá theo số học sinh đang học: dùng ở trang chủ và /bang-gia.
// price = đồng mỗi học sinh mỗi tháng; mức chọn theo tổng số học sinh, áp cho cả trung tâm.
// Phải khớp PRICE_TIERS trong app (frontend/src/lib/centerMgmt.js).
// price: null khi chưa có giá thật -> ẩn dòng giá trên trang, không ghi `offers` vào schema.
export const pricingTiers: readonly { name: string; price: number | null }[] = [
  { name: '1–99 học sinh', price: 39000 },
  { name: '100–299 học sinh', price: 37000 },
  { name: '300–499 học sinh', price: 32000 },
  { name: 'Từ 500 học sinh', price: 29000 },
]
export const priceUnit = 'đồng/học sinh/tháng'

// Trang /bang-gia
export const pricingPage = {
  meta: {
    title: 'Bảng giá phần mềm quản lý trung tâm học thêm | Tiny Ant',
    description:
      'Bảng giá Tiny Ant: 29.000–39.000 đồng/học sinh/tháng, đông học sinh giá càng thấp. Dùng thử miễn phí phần mềm quản lý trung tâm học thêm.',
  },
  crumb: 'Bảng giá',
  lesson: 'Bảng giá',
  title: 'Bảng giá Tiny Ant theo số học sinh',
  lead: 'Trung tâm trả theo số học sinh đang theo học mỗi tháng. Trung tâm càng đông học sinh thì giá mỗi em càng thấp. Trước khi đăng ký, trung tâm được dùng thử miễn phí 1 tháng.',
  tiersTitle: 'Bốn mức giá theo quy mô trung tâm',
  allFeatures: 'Tất cả tính năng',
  tierNote: 'Mức giá áp cho toàn bộ học sinh đang học. Ví dụ trung tâm 120 học sinh: 120 × 37.000 = 4.440.000 đồng/tháng.',
  tierCta: 'Dùng thử miễn phí',
  includedLesson: 'Mức nào cũng có',
  includedTitle: 'Tính năng có ở mọi mức giá',
  groups: [
    {
      title: 'Tuyển sinh',
      href: '/kiem-tra-dau-vao',
      items: [
        'Link thi thử xếp lớp, tự chấm, xếp trình độ',
        'Hẹn học thử miễn phí vào buổi học thật',
        'Chăm sóc học viên tiềm năng: hẹn gọi lại, ghi chú',
      ],
    },
    {
      title: 'Vận hành lớp',
      href: '/diem-danh-hoc-sinh',
      items: [
        'Lịch cố định từng thứ, buổi học bù',
        'Điểm danh nhanh, báo vắng tức thì',
        'Nhập học sinh từ Excel, phiếu mã QR',
      ],
    },
    {
      title: 'Giáo viên',
      href: '/xep-lich-day',
      items: [
        'Lịch dạy cả trung tâm, báo trùng phòng, trùng giáo viên',
        'Phân công giáo viên, trợ giảng theo lớp',
        'Lương theo buổi dạy, xuất Excel',
      ],
    },
    {
      title: 'Bài tập và kiểm tra',
      href: '/giao-bai-tap-online',
      items: [
        'Bài tập có hạn nộp, xem ai chưa nộp',
        'Bài kiểm tra có giờ, tự chấm',
        'Bài nộp bằng ảnh, bảng điểm lớp',
      ],
    },
    {
      title: 'Kho bài có sẵn',
      href: '/kho-bai-tap-co-san',
      items: [
        'Tiếng Anh lớp 6 và 8, ba mức, theo Unit',
        'Chuyên đề 12 thì, Khoa học tự nhiên lớp 6 và 8',
        'Không tính thêm tiền',
      ],
    },
    {
      title: 'Học phí',
      href: '/quan-ly-hoc-phi',
      items: [
        'Theo tháng, theo buổi hoặc gói buổi',
        'Biên lai, tự động nhắc học phí',
        'Đối soát sao kê chuyển khoản',
      ],
    },
    {
      title: 'Phụ huynh',
      href: '/bao-cao-phu-huynh',
      items: [
        'Báo vắng, tóm tắt buổi tối',
        'Báo cáo hằng tuần, nhận xét tháng',
        'Tab Học phí, chuyển tài khoản bằng mã PIN',
      ],
    },
    {
      title: 'Học sinh',
      href: '/hoc-sinh',
      items: [
        'Luyện kiểu chạm, mỗi phần khoảng 4 phút',
        'Hành trình Kiến Nhỏ, Nông trại kiến thức',
        'Bạn bè: học cùng, song đấu, lớp đấu lớp',
      ],
    },
  ],
  groupLink: 'Xem chi tiết',
  faq: {
    title: 'Hỏi đáp về bảng giá',
    items: [
      {
        q: 'Dùng thử miễn phí thế nào?',
        a: 'Trung tâm được dùng thử miễn phí 1 tháng. Anh/chị đăng ký dùng thử, Tiny Ant gọi lại trong 1 ngày làm việc để hướng dẫn bắt đầu.',
      },
      {
        q: 'Kho bài có sẵn có tính thêm tiền không?',
        a: 'Không. Bài Tiếng Anh, Khoa học tự nhiên có sẵn dùng được ở mọi mức giá, không tính thêm tiền.',
      },
      {
        q: 'Thanh toán bằng cách nào?',
        a: 'Anh/chị nhắn Zalo 0906490974, Tiny Ant sẽ hướng dẫn cách thanh toán.',
      },
      {
        q: 'Số học sinh tăng hay giảm thì tính tiền thế nào?',
        a: 'Tiny Ant chỉ tính học sinh đang học. Khi số học sinh sang mức mới, giá mỗi học sinh đổi theo mức đó từ tháng sau.',
      },
      {
        q: 'Có phải cài đặt gì không?',
        a: 'Không. Tiny Ant chạy trên trình duyệt của điện thoại và máy tính. Thêm vào màn hình chính là dùng như app, không cần tải từ App Store hay CH Play.',
      },
    ],
  },
}

// Trang /huong-dan (danh sách bài). Nội dung từng bài: src/content/guides/*.ts
export const guidesPage = {
  meta: {
    title: 'Hướng dẫn quản lý trung tâm học thêm | Tiny Ant',
    description:
      'Hướng dẫn thực tế cho chủ trung tâm học thêm: học phí theo tháng, buổi, gói; tính lương giáo viên; xếp lịch dạy; bài kiểm tra đầu vào; báo cáo phụ huynh.',
  },
  crumb: 'Hướng dẫn',
  lesson: 'Hướng dẫn',
  title: 'Hướng dẫn quản lý trung tâm học thêm',
  lead: 'Kinh nghiệm thực tế về học phí, lương giáo viên, lịch dạy, tuyển sinh và làm việc với phụ huynh, dùng được cho mọi trung tâm, dù có dùng Tiny Ant hay không.',
  readMore: 'Đọc bài',
  published: 'Đăng ngày',
  author: 'Tiny Ant',
  authorLabel: 'Tác giả',
}

// Danh sách bài hướng dẫn. Thân bài: src/content/guides/<đoạn cuối của href>.ts
export const guides = [
  {
    href: '/huong-dan/quan-ly-hoc-phi-lop-hoc-them',
    title: 'Cách quản lý học phí lớp học thêm: theo dõi, nhắc và đối soát',
    meta: {
      title: 'Cách quản lý học phí lớp học thêm hiệu quả | Tiny Ant',
      description:
        'Hướng dẫn quản lý học phí lớp học thêm: thống nhất cách tính, theo dõi ai đã đóng, nhắc khéo phụ huynh, đối soát chuyển khoản; so sánh Excel và phần mềm.',
    },
    crumb: 'Quản lý học phí lớp học thêm',
    published: '2026-11-07',
    modified: '2026-11-07',
  },
  {
    href: '/huong-dan/bai-kiem-tra-dau-vao-trung-tam',
    title: 'Cách thiết kế bài kiểm tra đầu vào cho trung tâm học thêm',
    meta: {
      title: 'Thiết kế bài kiểm tra đầu vào cho trung tâm học thêm | Tiny Ant',
      description:
        'Cách thiết kế bài thi xếp lớp cho trung tâm học thêm: chọn nội dung, độ dài, đặt khung điểm xếp trình độ, quy trình thi thử, học thử rồi ghi danh.',
    },
    crumb: 'Bài kiểm tra đầu vào',
    published: '2026-11-07',
    modified: '2026-11-07',
  },
  {
    href: '/huong-dan/bao-cao-phu-huynh-hang-tuan',
    title: 'Báo cáo học tập hằng tuần cho phụ huynh: nên báo gì, báo thế nào',
    meta: {
      title: 'Báo cáo học tập hằng tuần cho phụ huynh lớp học thêm | Tiny Ant',
      description:
        'Nên báo gì cho phụ huynh mỗi tuần, tần suất ra sao, viết nhận xét thế nào và cách giảm tin nhắn Zalo cho lớp học thêm. Kèm mẫu báo cáo để tham khảo.',
    },
    crumb: 'Báo cáo phụ huynh hằng tuần',
    published: '2026-11-07',
    modified: '2026-11-07',
  },
  {
    href: '/huong-dan/hoc-phi-theo-thang-theo-buoi-hay-theo-goi',
    title: 'Thu học phí theo tháng, theo buổi hay theo gói: chọn cách nào cho trung tâm nhỏ',
    meta: {
      title: 'Thu học phí theo tháng, theo buổi hay theo gói buổi? | Tiny Ant',
      description:
        'So sánh thu học phí theo tháng, theo buổi và theo gói buổi cho trung tâm học thêm: lớp nào hợp cách nào, xử lý buổi huỷ, vắng có phép, quy định nên viết sẵn.',
    },
    crumb: 'Học phí theo tháng, buổi hay gói',
    published: '2026-12-11',
    modified: '2026-12-11',
  },
  {
    href: '/huong-dan/cach-tinh-luong-giao-vien-day-them',
    title: 'Cách tính lương giáo viên dạy thêm theo buổi, kèm mẫu bảng lương',
    meta: {
      title: 'Cách tính lương giáo viên dạy thêm theo buổi, có mẫu | Tiny Ant',
      description:
        'Hướng dẫn tính lương giáo viên dạy thêm theo buổi: đặt đơn giá, đếm buổi từ điểm danh, xử lý dạy thay, dạy bù, trợ giảng, chốt kỳ. Kèm mẫu bảng lương.',
    },
    crumb: 'Tính lương giáo viên theo buổi',
    published: '2026-12-11',
    modified: '2026-12-11',
  },
  {
    href: '/huong-dan/xep-lich-day-trung-tam-khong-trung',
    title: 'Xếp lịch dạy cho trung tâm nhiều phòng, nhiều giáo viên mà không trùng',
    meta: {
      title: 'Cách xếp lịch dạy trung tâm học thêm không trùng phòng | Tiny Ant',
      description:
        'Xếp lịch dạy cho trung tâm học thêm nhiều phòng, nhiều giáo viên: chia ca cố định, xếp lớp khó trước, xem lịch theo phòng, giáo viên, đổi lịch có quy trình.',
    },
    crumb: 'Xếp lịch dạy không trùng',
    published: '2026-12-11',
    modified: '2026-12-11',
  },
] as const

// Trang 404
export const notFound = {
  meta: {
    title: 'Không tìm thấy trang | Tiny Ant',
    description:
      'Trang thầy cô tìm không có trên tinyant.app. Về trang chủ hoặc xem các tính năng của Tiny Ant.',
  },
  lesson: 'Lỗi 404',
  title: 'Không tìm thấy trang này',
  text: 'Đường dẫn có thể đã thay đổi hoặc bị gõ nhầm. Thầy cô thử một trong các trang dưới đây nhé.',
  homeLink: 'Về trang chủ',
  listTitle: 'Các trang của Tiny Ant',
}

// Pop-up đăng ký dùng thử — dùng chung cho mọi nút "Đăng ký dùng thử" trên mọi trang
export const leadForm = {
  title: 'Đăng ký dùng thử miễn phí',
  lead: 'Để lại số điện thoại, Tiny Ant gọi lại thầy cô trong 1 ngày làm việc.',
  closeLabel: 'Đóng form đăng ký dùng thử',
  sideNote: 'Tiny Ant gọi lại, hướng dẫn thầy cô dùng thử từng bước.',
  phoneLabel: 'Số điện thoại',
  phonePlaceholder: 'Ví dụ: 0912 345 678',
  nameLabel: 'Họ tên',
  namePlaceholder: 'Ví dụ: Cô Lan',
  centerLabel: 'Tên trung tâm',
  centerPlaceholder: 'Ví dụ: Lớp Ánh Dương',
  optional: '(không bắt buộc)',
  // Trường bẫy bot: người dùng không thấy, không điền
  honeypotLabel: 'Để trống ô này',
  phoneRequired: 'Vui lòng nhập số điện thoại.',
  phoneInvalid: 'Số điện thoại chưa đúng. Cần 10 số, bắt đầu bằng 03, 05, 07, 08 hoặc 09.',
  submit: 'Gửi đăng ký',
  submitting: 'Đang gửi…',
  success: 'Cảm ơn thầy cô! Tiny Ant sẽ gọi lại trong 1 ngày làm việc.',
  done: 'Đóng',
  errorLead: 'Chưa gửi được đăng ký. Thầy cô thử lại, hoặc gọi',
  errorTail: 'để được hỗ trợ ngay.',
  consentLead:
    'Khi bấm “Gửi đăng ký”, thầy cô đồng ý để Tiny Ant liên hệ qua số điện thoại trên, theo',
  consentLink: 'Chính sách bảo mật',
  newTab: '(mở trong tab mới)',
}

// BẢN NHÁP — cần người có chuyên môn pháp lý rà soát trước khi đăng chính thức.
export const privacy = {
  meta: {
    title: 'Chính sách bảo mật | Tiny Ant',
    description:
      'Chính sách bảo mật của Tiny Ant: dữ liệu thu thập khi thầy cô đăng ký dùng thử trên tinyant.app, dùng vào việc gì, lưu ở đâu và quyền của thầy cô.',
  },
  lesson: 'Thông tin pháp lý',
  title: 'Chính sách bảo mật',
  updated: 'Có hiệu lực từ ngày 01/11/2026',
  intro:
    'Phần này giải thích Tiny Ant thu thập dữ liệu gì khi thầy cô điền form “Đăng ký dùng thử” trên tinyant.app, dùng vào việc gì, lưu ở đâu và thầy cô có những quyền gì.',
  sections: [
    {
      heading: 'Chúng tôi thu thập gì',
      list: [
        'Số điện thoại (bắt buộc).',
        'Họ tên và tên trung tâm, nếu thầy cô tự điền.',
        'Nguồn truy cập nếu có trong đường dẫn (utm_source, utm_medium, utm_campaign), trang và vị trí nút đã dùng để đăng ký, thời điểm gửi.',
      ],
      paragraphs: ['Chúng tôi không thu thập dữ liệu của học sinh hay phụ huynh qua trang này.'],
    },
    {
      heading: 'Dùng để làm gì',
      list: [
        'Gọi lại để hướng dẫn thầy cô dùng thử Tiny Ant.',
        'Biết kênh nào giúp thầy cô tìm thấy Tiny Ant, để cải thiện trang này.',
      ],
      paragraphs: [
        'Chúng tôi không bán dữ liệu và không dùng số điện thoại của thầy cô cho mục đích khác.',
      ],
    },
    {
      heading: 'Lưu ở đâu, ai xem được',
      paragraphs: [
        'Dữ liệu đăng ký được ghi vào một bảng tính Google Sheets và gửi thông báo về hộp thư của Tiny Ant. Chỉ nhân sự Tiny Ant phụ trách tư vấn được xem.',
      ],
    },
    {
      heading: 'Chống spam',
      paragraphs: [
        'Form dùng Cloudflare Turnstile để phân biệt người thật với máy. Turnstile xử lý một số dữ liệu kỹ thuật của trình duyệt theo chính sách bảo mật của Cloudflare.',
      ],
    },
    {
      heading: 'Đo lường cách dùng trang',
      paragraphs: [
        'Trang dùng Microsoft Clarity để hiểu thầy cô dùng trang thế nào: lượt nhấp, cuộn trang và di chuyển chuột. Clarity không ghi lại nội dung thầy cô gõ vào ô nhập. Dữ liệu này được Microsoft xử lý theo chính sách bảo mật của Microsoft.',
      ],
    },
    {
      heading: 'Quyền của thầy cô',
      paragraphs: [
        `Thầy cô có thể yêu cầu xem, sửa hoặc xoá dữ liệu của mình, hoặc rút lại sự đồng ý, bằng cách email ${contact.email}. Chúng tôi phản hồi trong 1 ngày làm việc.`,
      ],
    },
  ],
}
