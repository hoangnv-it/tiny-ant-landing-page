import type { ReactNode } from 'react'

type Props = {
  id?: string
  /** Nhãn nhỏ màu brand phía trên tiêu đề ("Tuyển sinh", "Học sinh"…) */
  eyebrow?: string
  /** Đoạn mô tả ngắn dưới tiêu đề */
  lead?: ReactNode
  center?: boolean
  /** Thêm class cho nhãn (ví dụ bg-white khi nền section là brand-soft) */
  eyebrowClassName?: string
  className?: string
  children: ReactNode
}

// Tiêu đề section: nhãn nhỏ (trang trí, aria-hidden) + h2 + mô tả.
export default function SectionTitle({ id, eyebrow, lead, center, eyebrowClassName, className = "", children }: Props) {
  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <Eyebrow className={eyebrowClassName}>{eyebrow}</Eyebrow>}
      <h2 id={id} className="text-h2 lg:text-h2-lg">
        {children}
      </h2>
      {lead && <p className="mt-3 text-lead text-ink-2 lg:text-lead-lg">{lead}</p>}
    </div>
  )
}

/** Nhãn nhỏ đầu section: chữ brand-ink, nền brand-soft bo tròn */
export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`mb-3 inline-flex h-7 items-center rounded-full bg-brand-soft px-3 text-sm font-semibold text-brand-ink ${className}`}
    >
      {children}
    </span>
  )
}
