import type { ElementType, ReactNode } from 'react'

type Tone = 'default' | 'subtle' | 'brand' | 'sky' | 'info'
const tones: Record<Tone, string> = {
  default: 'border-line bg-white',
  subtle: 'border-line bg-subtle',
  brand: 'border-brand-soft bg-brand-soft',
  sky: 'border-hero-sky bg-hero-sky/45',
  info: 'border-info-soft bg-info-soft',
}

type Props = {
  as?: ElementType
  id?: string
  tone?: Tone
  className?: string
  children: ReactNode
}

// Thẻ như Card của app: nền trắng, viền line, bo 20px, bóng rất nhẹ.
export default function Card({ as: Tag = 'div', id, tone = 'default', className = '', children }: Props) {
  return (
    <Tag id={id} className={`rounded-card border shadow-card ${tones[tone]} ${className}`}>
      {children}
    </Tag>
  )
}
