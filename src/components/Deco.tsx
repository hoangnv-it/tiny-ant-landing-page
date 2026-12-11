// Hình trang trí phẳng dùng ở mọi trang (ngôi sao, mảng tròn); hình chỉ trang chủ dùng nằm ở DecoHome.tsx.
// Hình trang trí phẳng (docs/giao-dien-sinh-dong-plan.md mục 4.1). SVG nội tuyến, tô bằng màu chữ
// (text-sun, text-coral…), luôn aria-hidden. Không gradient. Mỗi section tối đa 3 hình, không đè chữ.

type Props = { className?: string }

/** Ngôi sao 4 cánh lấp lánh. Thêm class deco-twinkle để nhấp nháy chậm. */
export function Sparkle({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <path fill="currentColor" d="M12 0c.9 6.4 4.6 10.6 12 12-7.4 1.4-11.1 5.6-12 12-.9-6.4-4.6-10.6-12-12C7.4 10.6 11.1 6.4 12 0Z" />
    </svg>
  )
}

/** Mảng tròn lớn (mặt trời, mảng nền sau ảnh) */
export function Disc({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={className}>
      <circle cx="50" cy="50" r="50" fill="currentColor" />
    </svg>
  )
}

