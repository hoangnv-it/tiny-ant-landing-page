import type { ReactNode } from 'react'
import { tones, type Tone } from './tones'

type Props = {
  id?: string
  /** Nhãn nhỏ phía trên tiêu đề ("Tuyển sinh", "Học sinh"…) */
  eyebrow?: string
  /** Màu nhãn theo việc (tones.ts). Mặc định brand. */
  tone?: Tone
  /** Đoạn mô tả ngắn dưới tiêu đề */
  lead?: ReactNode
  center?: boolean
  /** Nhãn nền trắng (khi nền section đã có màu nhạt) */
  eyebrowWhite?: boolean
  /** Nền section đậm (ink / brand): tiêu đề và mô tả chữ trắng */
  onDark?: boolean
  className?: string
  children: ReactNode
}

// Tiêu đề section: nhãn nhỏ (trang trí, aria-hidden) + h2 + mô tả.
export default function SectionTitle({
  id,
  eyebrow,
  tone = 'brand',
  lead,
  center,
  eyebrowWhite,
  onDark,
  className = '',
  children,
}: Props) {
  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && (
        <Eyebrow tone={onDark ? 'ink' : tone} white={eyebrowWhite || onDark}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 id={id} className={`text-h2 lg:text-h2-lg ${onDark ? 'text-white' : ''}`}>
        {children}
      </h2>
      {lead && <p className={`mt-3 text-lead lg:text-lead-lg ${onDark ? 'text-white' : 'text-ink-2'}`}>{lead}</p>}
    </div>
  )
}

type EyebrowProps = {
  children: ReactNode
  /** Màu theo việc (tones.ts). Mặc định brand. */
  tone?: Tone
  /** Nền trắng, chữ màu theo việc (khi nền phía sau đã có màu) */
  white?: boolean
  className?: string
}

/** Nhãn nhỏ đầu section: nền nhạt bo tròn, chữ đậm cùng màu */
export function Eyebrow({ children, tone = 'brand', white, className = '' }: EyebrowProps) {
  const t = tones[tone]
  return (
    <span
      aria-hidden="true"
      className={`mb-3 inline-flex h-7 items-center rounded-full px-3 text-sm font-semibold ${white ? `bg-white ${t.ink}` : t.chip} ${className}`}
    >
      {children}
    </span>
  )
}
