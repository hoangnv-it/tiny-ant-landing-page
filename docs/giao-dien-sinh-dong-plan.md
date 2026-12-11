# Làm tinyant.app sinh động hơn (kế hoạch giao diện)

Ngày lập: 11/12/2026. Trạng thái: **xong, đã lên main** (11/12/2026). Q1–Q6 chốt theo đề xuất; Q5 không ghi nhãn "Phổ biến" (chưa có số thật). Chỗ làm khác plan: mục 11.

Mục tiêu: trang bớt "xanh–trắng một màu", có nhịp và có điểm nhấn, nhưng vẫn là hệ thống "Bright Storybook" của app. Không quay lại kiểu sách giáo khoa cũ (đã bỏ 12/2026), không đổi nội dung, không phá ngân sách JS < 80 KB và Lighthouse ≥ 90.

## 1. Chẩn đoán (đọc ảnh `shots/home-*.png` ngày 11/12)

Trang không thiếu nội dung, mà thiếu **tương phản và nhịp**. Cụ thể:

| # | Vấn đề | Ở đâu |
|---|---|---|
| D1 | Gần như chỉ có một sắc độ: nền `hero-sky`/`brand-soft`/`subtle`, chữ teal, icon teal, dấu tích teal, chip teal. Bảng màu có sẵn `warning`, `info`, `success`, `discovery`, `farm` nhưng trang chủ gần như không dùng | Mọi section |
| D2 | Nền section gần như cùng một màu trắng–xanh nhạt; mắt không biết đâu là chỗ chuyển ý | Từ Hero tới FAQ |
| D3 | Vòng đời 7 bước: 7 thẻ cùng nền `subtle`, cùng bố cục trái–phải, cùng chip. Cao khoảng 3 màn hình, đọc như một khối lặp | `Lifecycle.tsx` |
| D4 | Ảnh app nhỏ, chữ trong ảnh khó đọc, khung ảnh nằm phẳng trên nền nhạt nên chìm | Hero, Vòng đời |
| D5 | Không có "khoảnh khắc lớn": không có dải màu đậm nào, nút CTA cuối trang nằm trong thẻ nhạt giống mọi thẻ khác | CTA, Bắt đầu 3 bước, Footer |
| D6 | Trang tĩnh hoàn toàn: không có chuyển động khi cuộn, khi rê chuột | Toàn trang |
| D7 | Kho hình ấm (rương báu, sao, kim cương, quà, tranh cảnh lâu đài / thám hiểm / vũ trụ) đã có ở app (`frontend/public/ui`) nhưng landing chưa dùng; phần màu vàng–cam ấm vắng mặt | Khối học sinh, Kho bài |

Khách chính là chủ trung tâm (người lớn, cần tin cậy), nhưng sản phẩm bán cho họ là thứ **học sinh thích dùng**. Hướng thiết kế: phần nói với chủ trung tâm giữ gọn, rõ, tin cậy; phần nói về học sinh và các điểm chuyển ý thì được "chơi" nhiều màu hơn.

## 2. Nguyên tắc

1. **Màu có nghĩa, không rải ngẫu nhiên.** Mỗi việc của trung tâm có một màu riêng (mục 3.2), dùng lại ở trang tính năng tương ứng. Khách nhìn màu là biết đang đọc về việc gì.
2. **Nhịp sáng – nhạt – đậm.** Section đổi nền theo nhịp, có 1–2 dải màu đậm làm điểm dừng (mục 3.3).
3. **Hình phẳng, không gradient, không kính mờ, không bóng nặng.** Sinh động bằng mảng màu đặc, hình trang trí phẳng, tranh có sẵn của app và chuyển động nhẹ.
4. **Chữ vẫn đọc tốt.** Chữ luôn `ink` / `ink-2` / `*-ink` hoặc trắng trên nền đậm đạt 4.5:1. Màu tươi chỉ tô mảng, icon, viền.
5. **Không bịa.** Nhãn nổi trên ảnh (mục 4.2) lấy đúng số trong ảnh chụp dữ liệu giả và đúng tính năng có thật.
6. **Không đổi chữ, URL, heading, JSON-LD.** Chỉ đổi cách trình bày. Chữ mới (nếu có, như nhãn nổi) vẫn nằm trong `src/content/vi.ts`.

## 3. Màu

### 3.1 Bảng màu dùng được

Dùng toàn bộ token có sẵn (đã khớp app). Đề xuất thêm **2 màu chỉ để tô** cho landing (Q1), khai báo trong `tokens.css` và `ONLY_LANDING` của `scripts/check-tokens.mjs`:

| Token mới | Gợi ý mã | Vai | Không được |
|---|---|---|---|
| `sun` / `sun-soft` | #FFC83D / #FFF8E1 | Mảng vàng ấm, ngôi sao, gạch chân chữ nhấn, nền nhãn nổi | Làm màu chữ |
| `coral` / `coral-soft` | #FF7A6B / #FFEFEC | Mảng hồng san hô cho bước Tuyển sinh, hình trang trí | Làm màu chữ, làm màu lỗi |

Lý do: hai sắc ấm này có sẵn trong tranh Kiến Nhỏ (sao, rương, quà) nhưng thiếu trong token, nên hiện giờ trang chỉ có sắc lạnh. Nếu không muốn thêm token: dùng `warning` thay `sun`, `danger-soft` thay `coral-soft` (kém tươi hơn, và `danger` mang nghĩa lỗi).

### 3.2 Màu theo việc (dùng cho Vòng đời và trang tính năng)

Giữ đúng nghĩa màu của app: `discovery` (tím) chỉ cho trò chơi, `farm` chỉ cho Nông trại.

| Bước / trang | Màu tô | Nền nhạt | Trang tính năng dùng cùng màu |
|---|---|---|---|
| 1 Tuyển sinh | `coral` | `coral-soft` | `/kiem-tra-dau-vao` |
| 2 Vận hành lớp | `brand-bright` | `brand-soft` | `/diem-danh-hoc-sinh`, `/giao-bai-tap-online` |
| 3 Học phí | `sun` (icon dùng `warning`) | `sun-soft` | `/quan-ly-hoc-phi` |
| 4 Giáo viên | `info` | `info-soft` | `/xep-lich-day`, `/tinh-luong-giao-vien` |
| 5 Phụ huynh | `success` | `success-soft` | `/bao-cao-phu-huynh`, `/phu-huynh` |
| 6 Học sinh | `discovery` + `farm` | `discovery-soft` | `/hoc-sinh` |
| 7 Chủ trung tâm | `ink` | `page` | `/bang-gia` |

Màu vào: chip bước (nền nhạt, chữ `*-ink`), ô icon, dấu tích, số thứ tự lớn, mảng nền sau ảnh. Gom thành một map `stepTone` trong `src/components/tones.ts` để không viết lớp màu rời rạc ở từng section.

### 3.3 Nhịp nền cả trang chủ

| Section | Nền | Ghi chú |
|---|---|---|
| Hero | `hero-sky` đặc + tranh `hero-nen` ở chân khung | Điểm sáng nhất trang |
| Có quen không + Trước/Sau | trắng | Đọc kỹ, giữ yên |
| Vòng đời | trắng, mỗi bước một mảng màu theo 3.2 | Màu đổi liên tục khi cuộn |
| Kho bài có sẵn | `sun-soft` tràn hết bề ngang | Dải ấm đầu tiên |
| Học sinh | `discovery-soft` tràn hết + tranh cảnh | Phần "chơi" nhất |
| Bắt đầu 3 bước | **`ink` đậm**, chữ trắng | Dải đậm thứ nhất, điểm dừng |
| Bảng giá + Nhà trường | trắng | |
| FAQ + Đăng ký | trắng, khối Đăng ký **nền `brand` đặc**, chữ trắng | Dải đậm thứ hai, CTA nổi nhất trang |
| Footer | `page` | Giữ |

Dải màu tràn bề ngang có mép trên lượn sóng nhẹ (SVG một đường, cao 24–40px, cùng màu nền) để chuyển cảnh mềm hơn đường kẻ thẳng. Trắng trên `brand` (#00838A) đạt 4.6:1, trên `ink` đạt 14:1.

## 4. Hình và chi tiết

### 4.1 Hình trang trí phẳng

Bộ nhỏ SVG nội tuyến, tô bằng token, `aria-hidden`: chấm tròn, ngôi sao 4 cánh lấp lánh, đường cong nét đứt (đường đi của kiến), mảng "blob" bo tròn, chấm lưới. Nằm trong `src/components/Deco.tsx`. Mỗi section tối đa 3 hình, không đè lên chữ, ẩn bớt ở 375px.

Chữ nhấn trong tiêu đề (vd. "điểm danh, học phí, báo phụ huynh" ở h1) có **vệt bút đánh dấu** màu `sun` nằm dưới chữ (SVG hoặc `background` màu đặc, không gradient), thay cho việc chỉ đổi màu chữ sang teal.

### 4.2 Ảnh app nổi bật hơn

- Ảnh đặt trên **mảng màu đặc bo lớn** (nền nhạt của bước), khung lệch ra mép mảng một chút, thay vì nằm trên nền xám nhạt.
- **Nhãn nổi** (2 nhãn mỗi ảnh, thẻ trắng nhỏ viền `line`, icon màu theo bước) chỉ đúng chỗ đáng chú ý trong ảnh, vd. "Đã điểm danh 18/18", "Đã thu 9.483.000đ", "Phụ huynh đã nhận báo vắng". Số lấy từ ảnh chụp dữ liệu giả; chữ ở `vi.ts`. Đây là chữ HTML, không nằm trong ảnh.
- Ảnh máy tính to hơn ở ≥ 1280px (khoảng 58% bề ngang thẻ thay vì 50%).
- Điện thoại nghiêng nhẹ ±3° ở khối Học sinh (chỉ ở đây; phần chủ trung tâm giữ thẳng cho nghiêm túc).

### 4.3 Tranh của app chưa dùng (chép bằng `scripts/sync-brand.mjs`)

| Hình (app `frontend/public/ui`) | Dùng ở |
|---|---|
| `hero-nen.webp` (60 KB, 1600×600) | Chân khung Hero, phía sau ảnh app |
| `canh-tham-hiem.webp`, `canh-vu-tru.webp`, `canh-lau-dai.webp` | Khối Học sinh, trang `/hoc-sinh` |
| `vat-sao`, `vat-kim-cuong`, `vat-ruong-vang`, `vat-qua`, `ruong-bau` | Nhãn nổi khối Học sinh, dòng "rương báu, thử thách, chuỗi ngày" |
| `mon-toan`, `mon-van`, `lop-o-truong` | Kho bài (dòng "đang bổ sung"), Nhà trường |
| `kien-quyet-tam`, `kien-kinh-ram` | Thêm cho mục 4.4 nếu Q3 chốt |

Không vẽ thêm, không tạo kiến kiểu khác. Tranh luôn `alt=""`, qua `<Img>` (AVIF/WebP, lazy trừ Hero).

### 4.4 Kiến Nhỏ

Hiện chỉ ở hero, khối học sinh, CTA cuối, pop-up, 404. Đề xuất (Q3) thêm **3 chỗ nhỏ**, mỗi chỗ một tư thế, cao ≤ 96px, đứng ở mép section, không đè chữ:

- Kho bài: `kien-doc` (đọc sách).
- Bắt đầu 3 bước: `kien-ten-lua` bay dọc đường nét đứt nối 3 bước.
- Bảng giá: `kien-ngon-cai`.

Tối đa 6 lần Kiến Nhỏ trên trang chủ, không bao giờ 2 con trong một màn hình.

## 5. Chuyển động

Nhẹ, ngắn, có ích. Không thêm thư viện. Tổng JS thêm < 1 KB.

| Hiệu ứng | Cách làm | Ở đâu |
|---|---|---|
| Hiện dần khi cuộn tới (mờ → rõ, trượt lên 12px, 400ms) | Một `IntersectionObserver` dùng chung, gắn `data-reveal`; chỉ bật khi `<html class="js">` để tắt JS vẫn thấy hết | Thẻ, ảnh, nhãn nổi |
| Nhãn nổi bật lên lần lượt (trễ 120ms) | CSS `transition-delay` | Vòng đời |
| Thanh tiến độ 7 bước dính bên trái, chấm đổi màu theo bước đang đọc | CSS `position: sticky` + cùng observer | Vòng đời, ≥ 1280px |
| Rê chuột: thẻ nhấc 2px, bóng `shadow-hover` | CSS | Thẻ có link |
| Kiến Nhỏ ở Hero lắc tay chậm, ngôi sao lấp lánh | CSS `@keyframes`, 3–4s, lặp | Hero, Học sinh |
| Kiến tên lửa đi dọc đường nối 3 bước khi cuộn | CSS `animation-timeline: view()` (trình duyệt không hỗ trợ thì đứng yên) | Bắt đầu 3 bước |

Tất cả tắt khi `prefers-reduced-motion: reduce`. Không chạy hiệu ứng trên ảnh LCP. Kiểm `check:hydrate` vì `data-reveal` không được làm lệch HTML prerender.

## 6. Từng section trang chủ

| Section | Hiện tại | Sau |
|---|---|---|
| Header | Trắng, nút teal | Giữ. Thêm viền dưới màu `brand-bright` 2px khi đã cuộn |
| Hero | Khung `hero-sky/45`, ảnh nhỏ, kiến đứng cạnh | Nền `hero-sky` đặc, tranh `hero-nen` ở chân khung; vệt `sun` dưới chữ nhấn; ảnh máy tính to hơn, điện thoại chồng lệch; 2 nhãn nổi ("Đã điểm danh", "Đã thu học phí"); 2–3 hình lấp lánh; 3 dấu tích "Dùng thử 1 tháng…" thành chip có icon màu khác nhau |
| Có quen không | 6 thẻ trắng icon cam nhạt | Mỗi thẻ icon theo màu việc ở 3.2 (lịch = `info`, học phí = `sun`, phụ huynh = `success`…), để màu đã "giới thiệu" trước khi vào Vòng đời |
| Trước / Sau | Bảng một màu | Cột "Trước đây" nền `danger-soft` nhạt, chữ `ink-2`, icon dấu x; cột "Với Tiny Ant" nền `success-soft`, dấu tích `success`. Mobile: nút gạt "Trước / Sau" (tab có sẵn kiểu `role=tabpanel`, tắt JS hiện cả hai) |
| Vòng đời | 7 thẻ giống nhau | Mỗi bước một màu (3.2): số lớn 01–07 tô màu, chip màu, mảng nền màu sau ảnh, nhãn nổi. Thanh tiến độ dính bên trái ở desktop. Bước 6 Học sinh có 1 vật thưởng (sao/rương) trên mảng nền |
| Kho bài | Dải `brand-soft` | Dải `sun-soft` tràn ngang, thẻ Tiếng Anh viền trên `info`, thẻ KHTN viền trên `farm`; hình môn to hơn (120px); `kien-doc` ở góc; dòng "đang bổ sung" có hình `mon-toan`, `mon-van` mờ 60% |
| Học sinh | 3 thẻ điện thoại trên nền trắng | Dải `discovery-soft` tràn ngang có tranh cảnh mờ ở đáy; 3 điện thoại nghiêng ±3°, mỗi thẻ có nền màu riêng (Hành trình `info-soft`, Nông trại `farm-soft`, Bạn bè `sun-soft`); dòng "rương báu, thử thách, chuỗi ngày" thành hàng 4 vật thưởng có chữ |
| Bắt đầu 3 bước | 3 thẻ trắng | Dải `ink`, số 1–2–3 to màu `sun`/`brand-bright`/`coral`, đường nét đứt nối các bước, Kiến tên lửa; nút "Đăng ký dùng thử" trắng viền ngay dưới |
| Bảng giá | 4 ô giống nhau | Ô "1–99 học sinh" nổi bật (viền `brand`, nhãn "Phổ biến cho trung tâm nhỏ" nếu Q5 đồng ý), các mức sau có thanh nhỏ thể hiện giá giảm dần; `kien-ngon-cai` |
| FAQ + Đăng ký | Khối đăng ký nền nhạt | Khối đăng ký **nền `brand` đặc**, chữ trắng, nút trắng chữ `brand-ink`, Kiến Nhỏ to hơn, vài ngôi sao `sun` |
| Footer | `page` | Giữ, thêm hàng hình trang trí mảnh (chấm + đường kiến) ở mép trên |

## 7. Trang con

Làm sau trang chủ, dùng lại component:

- `PageHero` nhận `tone` theo 3.2: nền nhạt của việc, chip và icon cùng màu, 1–2 hình trang trí. Mỗi trang tính năng có màu riêng, khách chuyển trang vẫn thấy "đang ở việc học phí" hay "việc lịch dạy".
- Khối tính năng trong trang con dùng cùng nhãn nổi và mảng nền màu.
- `/hoc-sinh`: được "chơi" nhiều nhất (tranh cảnh, vật thưởng, điện thoại nghiêng).
- `/bang-gia`, `/huong-dan`, bài hướng dẫn, chính sách: chỉ đổi chip / icon / dải CTA cuối trang cho đồng bộ, giữ yên để đọc.
- 404: giữ.

## 8. Kỹ thuật và đo

- Component mới: `tones.ts` (map màu), `Deco.tsx` (hình phẳng), `Callout.tsx` (nhãn nổi), `Band.tsx` (dải tràn ngang + mép sóng), `useReveal` (một observer). Sửa: `PageHero`, `SectionTitle`/`Eyebrow` (nhận `tone`), các section ở mục 6.
- Ngân sách: JS thêm < 1 KB; ảnh thêm cho trang chủ ≤ 120 KB (AVIF), tất cả lazy trừ `hero-nen` (nhỏ, không phải LCP; LCP vẫn là chữ h1). Lighthouse mobile ≥ 90 cả 4 mục, CLS không tăng (mọi ảnh và nhãn có kích thước cố định).
- Kiểm: `npm run build`, `check:seo`, `check:links`, `check:hydrate`, `check:a11y` (độ tương phản), `lint`, `check:tokens`, `npm run shots` ở 375 / 768 / 1280 / 1440, không cuộn ngang.
- Cập nhật "Luật thiết kế" trong `CLAUDE.md`: thêm token `sun`/`coral` (nếu Q1), màu theo việc, nhịp nền, chỗ được đặt Kiến Nhỏ (nếu Q3), luật chuyển động.
- Đo hiệu quả: Clarity (`src/lib/clarity.ts`) đang chạy. Ghi lại 2 tuần trước khi đổi rồi so 2 tuần sau: độ sâu cuộn trang chủ, tỷ lệ bấm "Đăng ký dùng thử" theo `data-position`. Đây là so sánh trước/sau, không phải A/B.

## 9. Câu hỏi cần chốt

| # | Câu hỏi | Đề xuất |
|---|---|---|
| Q1 | Thêm 2 màu chỉ để tô `sun` (vàng) và `coral` (hồng san hô) riêng cho landing, không có trong app? | **Có.** Đây là thay đổi tạo khác biệt lớn nhất. Không thêm thì dùng `warning` / `danger-soft`, kém tươi hơn |
| Q2 | Cho phép 2 dải nền đậm (`ink` ở Bắt đầu 3 bước, `brand` ở khối Đăng ký) với chữ trắng? Không phải dark mode, chỉ là mảng màu | **Có** |
| Q3 | Thêm Kiến Nhỏ ở 3 chỗ (Kho bài, Bắt đầu 3 bước, Bảng giá), tối đa 6 trên trang chủ? | **Có**, mỗi chỗ một con nhỏ ở mép |
| Q4 | Chuyển động khi cuộn như mục 5 (nhẹ, tắt khi giảm chuyển động)? | **Có** |
| Q5 | Bảng giá: thêm nhãn "Phổ biến cho trung tâm nhỏ" ở mức 1–99? Chỉ được ghi nếu đúng là đa số khách ở mức đó | Hỏi số thật; chưa biết thì **không** ghi nhãn, chỉ làm nổi ô |
| Q6 | Làm thử 1 section trước để duyệt hướng (Hero + 2 bước đầu Vòng đời, chụp 375/1440), rồi mới làm cả trang? | **Có** (chủ sản phẩm sau đó yêu cầu làm hết một lượt) |

## 10. Thứ tự làm

| Đợt | Việc | Kết quả |
|---|---|---|
| 0 | Token (Q1), `tones.ts`, `Deco`, `Callout`, `Band`, `useReveal`; chép tranh mới bằng `sync-brand` | Nền móng, chưa đổi giao diện |
| 1 (duyệt) | Hero + Vòng đời bước 1–2 | Ảnh chụp 375 / 1440 gửi duyệt hướng (Q6) |
| 2 | Phần còn lại trang chủ theo mục 6 | Trang chủ xong |
| 3 | `PageHero` theo `tone`, 10 trang tính năng / đối tượng, `/hoc-sinh` | Trang con đồng bộ |
| 4 | Bảng giá, hướng dẫn, bài viết, chính sách: chip, icon, dải CTA | Toàn site đồng bộ |
| 5 | Kiểm mục 8, sửa `CLAUDE.md`, chụp `shots`, hỏi trước khi push (push là Cloudflare tự deploy) | Lên tinyant.app |

## 11. Nhật ký (11/12/2026)

Đã làm hết các đợt 0–5. Kiểm: `check:seo`, `check:links`, `check:hydrate`, `check:a11y` (axe, tương phản, JS, responsive, tắt JS), `lint`, `check:tokens` đều đạt. Lighthouse mobile: `/` 94 / 100 / 100 / 100, `/hoc-sinh` 100 / 100 / 100 / 100. JS nén: `/` 77,0 KB, `/quan-ly-hoc-phi` 75,1 KB, `/bang-gia` 73,2 KB, bài hướng dẫn 75,9 KB.

Chỗ làm khác plan:

| Mục | Plan | Đã làm | Lý do |
|---|---|---|---|
| 3.1 | 4 token `sun`, `sun-soft`, `coral`, `coral-soft` | Thêm `coral-ink` (#B23A2E) | Chữ trên nền `coral-soft` cần màu đạt 4.5:1 mà không mượn `danger-ink` (mang nghĩa lỗi) |
| 4.3 | Dùng `hero-nen.webp` ở Hero | Không dùng; Hero vẽ phẳng mặt trời, mây, ngôi sao bằng token | Tranh đó có sẵn một Kiến Nhỏ, trùng với kiến chỉ tay của Hero |
| 4.3 | Nhiều tranh cảnh | Chỉ `canh-tham-hiem` (khối học sinh, thay kiến tên lửa ở đó), `vat-sao`, `vat-cup`, `vat-ruong-vang`, `lop-o-truong` | Tranh cảnh nào cũng có Kiến Nhỏ; giữ tối đa 6 kiến trên trang chủ |
| 5 | Thanh tiến độ Vòng đời từ 1280px | Từ 1536px | Ở 1280–1440px thanh chiếm chỗ làm ảnh app nhỏ đi (ngược mục 4.2) |
| 5 | Một `IntersectionObserver` cho hiện dần | Chỉ CSS (scroll-driven animation, `data-reveal`), 0 KB JS | Không đụng hydrate; trình duyệt chưa hỗ trợ thì đứng yên. Script chụp ảnh và a11y chạy với giảm chuyển động |
| 6 | Trước/Sau: nút gạt trên mobile | Không làm nút gạt; tô nền cột (đỏ nhạt / xanh lá nhạt) ở mọi cỡ | Mobile vốn đã xếp từng dòng thành khối có nhãn, nút gạt chỉ thêm JS |
| 6 | Footer: hàng hình trang trí | Bỏ | Footer nằm trong JS mọi trang; giữ ngân sách |
| 8 | — | Trang chủ thành route lazy (`src/routes.tsx`) | Trước đó JS các khối trang chủ nằm trong chunk chính, trang con tải theo; bài hướng dẫn vượt 80 KB (80,1). Sau khi tách: 75,9 KB |

Kiến Nhỏ trên trang chủ (6): Hero (chỉ tay), Kho bài (đọc sách), Học sinh (trong tranh thám hiểm), Bắt đầu 3 bước (tên lửa), Bảng giá (ngón cái), khối Đăng ký (reo).

