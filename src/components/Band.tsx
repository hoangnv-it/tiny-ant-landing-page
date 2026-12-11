import type { ReactNode } from 'react'
import Container from './Container'
import { WaveTop } from './DecoHome'

export type BandColor = 'sun' | 'discovery' | 'ink'

// Lớp viết đủ chữ để Tailwind quét được: nền dải + màu mép sóng (cùng màu)
const colors: Record<BandColor, { bg: string; wave: string }> = {
  sun: { bg: 'bg-sun-soft', wave: 'text-sun-soft' },
  discovery: { bg: 'bg-discovery-soft', wave: 'text-discovery-soft' },
  ink: { bg: 'bg-ink', wave: 'text-ink' },
}

type Props = {
  color: BandColor
  /** Màu dải ngay phía trên (hai dải liền nhau): tô nền sau mép sóng cho liền mạch */
  prev?: BandColor
  className?: string
  /** Class cho Container bên trong */
  innerClassName?: string
  children: ReactNode
}

// Dải màu tràn hết bề ngang, mép trên lượn sóng (docs/giao-dien-sinh-dong-plan.md mục 3.3).
// Tạo nhịp cho trang: chỗ chuyển ý, phần "chơi" (học sinh) và điểm dừng (nền đậm).
export default function Band({ color, prev, className = '', innerClassName = '', children }: Props) {
  const c = colors[color]
  return (
    <div className={`relative ${className}`}>
      <div className={prev ? colors[prev].bg : ''}>
        <WaveTop className={c.wave} />
      </div>
      <div className={`${c.bg} pb-section lg:pb-section-lg`}>
        <Container className={`pt-8 lg:pt-12 ${innerClassName}`}>{children}</Container>
      </div>
    </div>
  )
}
