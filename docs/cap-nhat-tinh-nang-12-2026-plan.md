# Cập nhật tinyant.app theo tính năng mới (12/2026)

Ngày lập: 11/12/2026. Sửa lần 2: 11/12/2026. Trạng thái: **xong, đã lên main** (đợt 0: f3bbd7a; giao diện mới + nội dung + 3 trang + 3 bài hướng dẫn: nhánh redesign-he-thong-moi, gộp vào main 11/12/2026).

Đã chốt:
- Landing **không nói gì về dữ liệu** (nơi lưu, sao lưu, bảo vệ dữ liệu cá nhân) cho tới khi chuyển hạ tầng về Việt Nam xong. Khi đó mới thêm lại.
- Hành trình Kiến Nhỏ có nội dung cho **lớp 6 và lớp 8**.
- **Làm lại toàn bộ giao diện theo hệ thống của app** (mục 6), gộp với việc cập nhật nội dung: mỗi section dựng mới một lần với nội dung mới.
- Q1–Q6 chốt theo đề xuất: làm hết các đợt; dùng 3 đường dẫn mới; đổi sang logo Kiến Nhỏ mới; Heo đất / Việc nhà chỉ một dòng ở trang Phụ huynh; kho bài có sẵn có ở mọi mức giá (ghi "không tính thêm tiền"); lời chứng thực vẫn tắt.

## 1. Hiện trạng

Nội dung landing viết xong ngày 07/11/2026, sửa bảng giá ngày 28/11. Từ đó app đã ra khoảng 90 commit tính năng, phần lớn chưa có trên trang.

Trang live (đọc ngày 11/12) gồm: Hero → Có quen không → Trước/Sau → Vòng đời 6 bước → 3 bước bắt đầu → Bảng giá → Nhà trường → "Cùng học, cùng lớn lên" (chỉ có tranh) → FAQ → CTA. Có 7 trang tính năng/đối tượng, 3 bài hướng dẫn, trang bảng giá và trang chính sách bảo mật.

Lỗi đang hiện cho khách xem:

| # | Lỗi | Cách sửa |
|---|---|---|
| L1 | FAQ "Dữ liệu của trung tâm lưu ở đâu, có an toàn không?" hiện nguyên chữ `[[TODO: …]]`, và nằm cả trong JSON-LD FAQPage | **Xoá hẳn câu hỏi này** (`vi.ts` dòng 414–415). FAQPage sinh từ cùng danh sách nên tự khớp |
| L2 | 6 chỗ ảnh `[[TODO: ảnh chụp màn hình …]]` ở trang tính năng | `features/*.ts`, xem đợt 0 và 3.6 |
| L3 | Mục "Cùng học, cùng lớn lên" chỉ có tranh, không nói gì | Thay bằng thẻ học sinh ở 3.1 |

Trang `/chinh-sach-bao-mat` giữ nguyên. Trang này chỉ nói về số điện thoại khách để lại ở form đăng ký dùng thử, và phải có vì form đang thu số điện thoại.

Còn một việc cần kiểm thêm: app đã đổi sang logo Kiến Nhỏ mới (`kien_nho_moi` bật cho mọi người), còn landing vẫn dùng logo cũ (Q3).

## 2. Tính năng mới: đưa gì lên trang

Đã đối chiếu cờ trên production ngày 11/12. Chỉ quảng bá tính năng đang chạy cho mọi người. Giữ đúng luật "không bịa": không có AI, không có cổng thanh toán, không có app trên store.

### A. Vận hành trung tâm (điểm bán chính cho chủ trung tâm)

| Tính năng | Ra ngày | Đưa lên |
|---|---|---|
| Học phí theo buổi / gói buổi, khoản thu lẻ; huỷ buổi thì dạy bù hoặc trừ tiền; tuỳ chọn trừ tiền buổi vắng có phép | 01/12 | Trang Học phí, Bảng giá, FAQ |
| Lương giáo viên và trợ giảng; giáo viên tự xem "Lịch sử giảng dạy" | 01–03/12 | **Trang mới** (3.2) |
| Lịch dạy toàn trung tâm theo Ngày/Tuần, phòng học, cảnh báo trùng lịch, màu theo giáo viên; lịch cố định từng thứ, đổi giờ các buổi sau | 01–03/12 | **Trang mới** (3.2) |
| Ma trận phân công giáo viên – lớp | 03/12 | Trang Lịch dạy |
| Chăm sóc học viên tiềm năng: hẹn gọi lại, ngày học lại, ghi chú, thao tác hàng loạt | 01/12 | Trang Kiểm tra đầu vào (đổi tên thành Tuyển sinh) |
| Đóng lớp, nhân bản lớp sang khoá mới | 01/12 | Vòng đời bước 2 |
| Bảng điểm của lớp; bài nộp bằng ảnh, giáo viên chấm tay | 01/12 | Trang Giao bài |
| Nhận xét tháng gửi phụ huynh | 01/12 | Trang Báo cáo phụ huynh |
| Thông báo lớp, tự báo khi huỷ buổi; hộp thông báo và chuông cho mọi người | 01–02/12 | Trang Điểm danh, Báo cáo phụ huynh |
| Tổng quan: biểu đồ học viên và tài chính 6 tháng, việc cần làm hôm nay | 28/11, 03/12 | Vòng đời bước 6 |
| Nhập Excel có file mẫu (học viên, giáo viên, câu hỏi), xuất Excel | 01–03/12 | FAQ "Chuyển từ Excel" |
| Giáo vụ (chủ trung tâm tự đặt), nhật ký thao tác | 01/12 | Vòng đời bước 6 |
| Ẩn mục menu trung tâm không dùng | 07/12 | Một dòng ở bước 6 |
| Thẻ "Bắt đầu với Tiny Ant" cho trung tâm mới | 01/12 | Mục "Bắt đầu trong 3 bước" |
| Báo lỗi và góp ý ngay trong app | 08/12 | FAQ "Gặp lỗi thì báo ai" |

### B. Nội dung học có sẵn (điểm khác biệt mới)

Trước đây trung tâm phải tự soạn bài. Giờ đã có sẵn:

- Tiếng Anh lớp 6 và lớp 8: bộ đề 3 mức (Cơ bản / Nâng cao / Chuyên sâu), Luyện nhanh theo Unit, Đề ôn tổng hợp đi theo thứ tự đề trên lớp.
- Chuyên đề: "12 thì trong Tiếng Anh", KHTN 6, KHTN 8 học kì I (kèm 3 đề ôn theo mức).
- Giáo viên thêm bài có sẵn vào thư viện của mình rồi giao cho lớp.

Đây là câu trả lời cho nỗi lo "soạn bài mất công". Đề xuất làm **trang mới** (3.2). Ghi đúng phạm vi: "Tiếng Anh lớp 6 và 8, KHTN lớp 6 và 8, đang bổ sung thêm lớp khác". Không viết "đủ mọi lớp".

Không quảng bá: 84 động từ bất quy tắc (soạn riêng cho một lớp) và gói ôn CK1 THCS Lê Lợi (soạn riêng cho một trường).

### C. Học sinh: học như chơi

| Tính năng | Ghi chú |
|---|---|
| Mỗi màn một câu, chạm để trả lời, chấm ngay, câu sai làm lại cuối buổi | Viết đơn giản, không nêu tên app khác |
| Bài dài tự chia thành phần khoảng 4 phút | Rất hợp ý phụ huynh ("con không ngồi lâu") |
| Hành trình Kiến Nhỏ: bản đồ học Tiếng Anh có cốt truyện | Ghi đúng: **lớp 6 và lớp 8** |
| Nông trại kiến thức: học xong được hạt giống, trồng, tưới, thu hoạch | |
| Rương báu, Thử thách hôm nay, Thành tích | |
| Bạn bè: hẹn học cùng, song đấu, Vườn chung, Lớp đấu lớp | Chỉ kể tính năng, không nói về quyền riêng tư hay dữ liệu |
| Giao diện đổi theo tuổi (lớp 1–5, 6–9, 10–12) | |

### D. Phụ huynh

Nhận xét tháng, lịch học theo lưới giờ, hộp thông báo, số bạn của con. "Việc nhà và Heo đất" là tính năng gia đình, không liên quan trực tiếp tới trung tâm: chỉ nhắc một dòng ở trang Phụ huynh (Q4).

### Không đưa lên

- Mọi nội dung về dữ liệu: nơi lưu, sao lưu, đồng ý xử lý dữ liệu, trang "Dữ liệu của tôi", tự xoá ảnh bài làm sau 12 tháng, Luật 91/2025. Thêm lại sau khi chuyển hạ tầng về Việt Nam.
- Chống trùng và gộp tài khoản học sinh, xác thực hai lớp (cờ đang tắt).
- Cờ tính năng và chế độ bảo trì (việc nội bộ).
- Luyện nói (chỉ bật khi phụ huynh đồng ý mục giọng nói).

## 3. Sửa từng trang

### 3.1 Trang chủ (`vi.ts`)

| Mục | Sửa |
|---|---|
| Hero | Giữ khung. Câu lead thêm "xếp lịch dạy, tính lương giáo viên, kho bài có sẵn". Title SEO giữ từ khoá chính |
| Có quen không | Thêm 2 nỗi lo: "Xếp lịch dạy bằng bảng, trùng phòng mới biết" và "Cuối tháng đếm buổi tính lương từng giáo viên". Bỏ bớt 1 câu để còn tối đa 6 câu |
| Trước / Sau | Thêm 2 dòng: Lịch dạy, Lương giáo viên. Dòng Học phí thêm "theo tháng, theo buổi hoặc gói buổi" |
| Vòng đời | Bước 1 thêm chăm sóc học viên tiềm năng. Bước 2 thêm lịch cố định, huỷ buổi tự báo, bảng điểm, bài nộp ảnh, nhân bản lớp. Bước 3 thêm học phí theo buổi / gói, khoản thu lẻ, trừ tiền buổi huỷ. Bước 4 thêm nhận xét tháng, hộp thông báo. Bước 5 viết lại theo mục 2C. Bước 6 thêm lịch dạy cả trung tâm, lương, biểu đồ 6 tháng, giáo vụ, nhật ký thao tác |
| **Mới: Kho bài có sẵn** | Đặt sau Vòng đời: 3 thẻ (Tiếng Anh 6 và 8, Chuyên đề, KHTN 6 và 8), link sang trang mới |
| "Cùng học, cùng lớn lên" (L3) | Giữ tranh, thêm 4 thẻ thật: Hành trình (lớp 6, 8), Nông trại, Thử thách, Bạn bè. Link `/hoc-sinh` |
| FAQ | Xoá câu dữ liệu (L1). Thêm: "Học phí theo buổi hoặc gói buổi được không?", "Có tính lương giáo viên không?", "Có bài tập sẵn hay phải tự soạn?", "Gặp lỗi thì báo ai?". Từ 9 câu thành 12 câu, FAQPage tự khớp |
| 3 bước bắt đầu | Bước 2 thêm "nhập danh sách từ Excel theo file mẫu" |

### 3.2 Trang tính năng mới (`src/content/features/`)

Đường dẫn chọn theo từ khoá người dùng hay tìm (Q2):

1. `/xep-lich-day` – Xếp lịch dạy và phân công giáo viên: lịch Ngày/Tuần, phòng học, cảnh báo trùng, lịch cố định, màu theo giáo viên, ma trận phân công.
2. `/tinh-luong-giao-vien` – Tính lương giáo viên và trợ giảng theo buổi dạy, giáo viên tự xem lịch sử giảng dạy, xuất Excel.
3. `/kho-bai-tap-co-san` – Kho bài có sẵn: Tiếng Anh 6 và 8 ba mức, Luyện nhanh theo Unit, Chuyên đề, KHTN 6 và 8; luyện kiểu chạm, mỗi phần khoảng 4 phút.

Thêm vào `featurePages`, menu Tính năng và footer.

### 3.3 Sửa trang tính năng cũ

| Trang | Thêm |
|---|---|
| `quan-ly-hoc-phi` | Theo buổi / gói buổi, khoản thu lẻ, huỷ buổi → dạy bù hoặc trừ tiền, trừ buổi vắng có phép. Ảnh biên lai và đối soát (L2) |
| `kiem-tra-dau-vao` | Khối "Chăm sóc học viên tiềm năng". Giữ URL, tên trong menu đổi thành "Tuyển sinh & kiểm tra đầu vào" |
| `diem-danh-hoc-sinh` | Lịch cố định từng thứ, huỷ buổi tự báo phụ huynh, dạy bù |
| `giao-bai-tap-online` | Bài nộp ảnh chấm tay, bảng điểm lớp, giao bài có sẵn, chia phần ngắn |
| `bao-cao-phu-huynh` | Nhận xét tháng, hộp thông báo, lịch học theo giờ |
| `hoc-sinh` | Viết lại theo mục 2C, thêm ảnh game (L2) |
| `nha-truong` | Bảng điểm, bộ đề có sẵn theo chương trình |

### 3.4 Trang bảng giá

Giá không đổi (vẫn khớp `PRICE_TIERS` của app). Danh sách "Tính năng có ở mọi mức giá": thêm nhóm "Giáo viên" (lịch dạy, lương, phân công) và "Kho bài có sẵn", cập nhật nhóm Học phí và Học sinh. Thêm câu hỏi "Kho bài có sẵn có tính thêm tiền không?" (Q5).

### 3.5 Bài hướng dẫn mới (SEO, mỗi bài khoảng 1.200 chữ, dùng được dù không dùng Tiny Ant)

1. Thu học phí theo tháng, theo buổi hay theo gói: chọn cách nào cho trung tâm nhỏ.
2. Cách tính lương giáo viên dạy thêm theo buổi, kèm mẫu bảng.
3. Xếp lịch dạy cho trung tâm nhiều phòng, nhiều giáo viên mà không trùng.

### 3.6 Ảnh chụp màn hình

Chụp từ một **trung tâm demo** với tên giả. Không dùng dữ liệu học sinh thật (lớp Lê Lợi, lớp cô Thủy). Cần ảnh: lịch dạy tuần, bảng lương, học phí theo gói, biên lai, đối soát, bảng điểm, Hành trình, Nông trại, Bạn bè, kho bài. Ảnh phụ huynh và học sinh chụp khung 390px, đặt trong `PhoneFrame`.

## 4. Thứ tự làm

| Đợt | Việc | Kết quả |
|---|---|---|
| 0 | Xoá câu FAQ dữ liệu (L1). Ẩn 6 ô ảnh TODO cho tới khi có ảnh thật | Hết chữ TODO trên trang live |
| 1 | Trang chủ (3.1) và bảng giá (3.4) | Khách thấy đủ tính năng mới ngay trang đầu |
| 2 | 3 trang tính năng mới (3.2) và sửa 7 trang cũ (3.3) | Phủ từ khoá: xếp lịch dạy, tính lương giáo viên, bài tập có sẵn |
| 3 | Dựng trung tâm demo, chụp ảnh (3.6), logo mới (Q3) | Hết TODO ảnh |
| 4 | 3 bài hướng dẫn (3.5) | Thêm lượt tìm kiếm tự nhiên |
| Sau | Khi hạ tầng đã về Việt Nam: thêm câu FAQ dữ liệu, có thể thêm trang bảo vệ dữ liệu | Ngoài phạm vi plan này |

Mỗi đợt: `npm run build`, rồi `check:seo`, `check:links`, `check:hydrate`, `check:a11y`, `lint`, chạy Lighthouse trang chủ và trang mới (≥ 90), chụp `npm run shots` ở 375/768/1280/1440. Push lên `main` là Cloudflare tự deploy, nên phải hỏi trước mỗi lần push.

## 5. Câu hỏi đã chốt (11/12/2026)

Q1 làm hết · Q2 `/xep-lich-day`, `/tinh-luong-giao-vien`, `/kho-bai-tap-co-san` · Q3 logo mới · Q4 Heo đất một dòng · Q5 kho bài có sẵn không tính thêm tiền · Q6 lời chứng thực vẫn tắt.

## 6. Giao diện mới theo hệ thống của app

Nguồn: `docs/thiet-ke-giao-dien.md` của app (Phụ lục A thắng mục 2), bộ nhận diện `docs/nhan-dien-kien-nho-plan.md`.

**Lấy nguyên:** token màu Phụ lục A (`brand` #00838A, `ink` #102A4C, `line`, `page`, các màu ngữ nghĩa và bản `*-ink` / `*-soft`), font Be Vietnam Pro (một họ, tự host), logo Tiny Ant Assistant, icon Material Symbols Outlined, thẻ trắng viền `line` bo 16px, nút teal đậm, chip bo tròn. Luật: không gradient, không kính mờ, không bóng nặng, không dark mode, không emoji làm icon, chữ dùng màu `*-ink`, màu tươi chỉ để tô icon, viền, thanh.

**Khác app (vì người đọc là chủ trung tâm):** mật độ thoáng hơn kiểu trang giới thiệu. Kiến Nhỏ chỉ ở hero, khối học sinh, CTA cuối trang và trang 404. Phần cho chủ trung tâm dùng ảnh chụp màn hình thật.

**Bỏ:** phong cách sách giáo khoa cũ (nền giấy be, Bitter, Hanken Grotesk, tranh màu nước, khung ảnh nghiêng, viền giấy). Ảnh mẫu `design/landing page - design.png` không còn là chuẩn; viết lại phần "Luật thiết kế" trong `CLAUDE.md`.

**Giữ:** URL, h1, title, description, JSON-LD, sitemap, `Img` (AVIF/WebP), pop-up đăng ký, mọi lệnh `check:*`, ngân sách JS < 80 KB, Lighthouse ≥ 90.

**Hình:**
- Bộ hình Kiến Nhỏ chép từ `frontend/public/ui` của app sang `src/assets/brand/` bằng `scripts/sync-brand.mjs` (danh sách file cố định), rồi qua vite-imagetools. Không vẽ thêm, không tạo kiến kiểu khác.
- Ảnh chụp màn hình: chạy chính các trang của app với dữ liệu giả (bộ mock của `frontend/tests/helpers`) trong Chromium, chụp bằng `scripts/app-shots.mjs`. Tên người, tên trung tâm đều là tên giả. Không dùng dữ liệu production.
- Favicon, icon, og-image làm lại từ logo mới.

**Kiểm màu:** `scripts/check-tokens.mjs` so màu trong `tokens.css` với `frontend/tailwind.config.js` của app, báo khi lệch.

**Thứ tự làm (thay mục 4):** token + font + component nền → header, footer, pop-up → trang chủ → trang tính năng (cũ và mới) → bảng giá, hướng dẫn, 404, chính sách → ảnh chụp → bài hướng dẫn mới → kiểm tra, chụp ở 375/768/1280/1440, commit, push.
