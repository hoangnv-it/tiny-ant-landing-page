// Hình trang trí phẳng chỉ trang chủ dùng (tách khỏi Deco.tsx để JS các trang khác nhỏ hơn).
// SVG nội tuyến, tô bằng màu chữ, luôn aria-hidden. Không gradient.

type Props = { className?: string }

/** Chùm chấm tròn nhỏ */
export function Dots({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 64 40" aria-hidden="true" focusable="false" className={className}>
      <g fill="currentColor">
        <circle cx="6" cy="6" r="4" />
        <circle cx="24" cy="10" r="3" />
        <circle cx="42" cy="4" r="2.5" />
        <circle cx="14" cy="26" r="2.5" />
        <circle cx="34" cy="28" r="4" />
        <circle cx="56" cy="20" r="3" />
        <circle cx="52" cy="36" r="2" />
      </g>
    </svg>
  )
}

/** Đường cong nét đứt: đường đi của kiến */
export function Trail({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 240 60" fill="none" aria-hidden="true" focusable="false" className={className} preserveAspectRatio="none">
      <path
        d="M2 48C40 8 78 8 112 30s76 26 126-20"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 10"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

/** Đám mây trắng phẳng */
export function Cloud({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 120 52" aria-hidden="true" focusable="false" className={className}>
      <path
        fill="currentColor"
        d="M26 52a22 22 0 0 1-2-43.9A28 28 0 0 1 76 9a20 20 0 0 1 22 13.4A15 15 0 0 1 106 52Z"
      />
    </svg>
  )
}

/** Mép trên lượn sóng của dải màu tràn ngang. Tô cùng màu nền dải (text-*). */
export function WaveTop({ className = '' }: Props) {
  return (
    <svg
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`block h-6 w-full lg:h-10 ${className}`}
    >
      <path fill="currentColor" d="M0 40V22C180 2 360 2 540 16s360 26 540 10S1300 0 1440 14v26Z" />
    </svg>
  )
}
