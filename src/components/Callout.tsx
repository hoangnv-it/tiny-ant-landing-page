import Icon, { type IconName } from './icons'
import { tones, type Tone } from './tones'

export type CalloutSpec = { icon: string; text: string }

type Props = CalloutSpec & {
  tone: Tone
  /** Vị trí tuyệt đối so với khung ảnh, ví dụ "top-4 -left-3" */
  className?: string
}

// Nhãn nổi trên ảnh app (docs/giao-dien-sinh-dong-plan.md mục 4.2): chỉ vào một chỗ đáng chú ý trong ảnh.
// Chữ lấy đúng số trong ảnh chụp dữ liệu giả (nội dung ở vi.ts). aria-hidden vì alt của ảnh đã nói đủ.
export default function Callout({ icon, text, tone, className = '' }: Props) {
  const t = tones[tone]
  return (
    <span
      aria-hidden="true"
      data-reveal
      className={`pointer-events-none absolute z-10 hidden items-center gap-2 rounded-xl border border-line bg-white py-2 pr-3.5 pl-2 text-sm font-semibold whitespace-nowrap text-ink shadow-floating sm:flex ${className}`}
    >
      <span className={`grid size-7 shrink-0 place-items-center rounded-lg ${t.chip}`}>
        <Icon name={icon as IconName} className="size-4" />
      </span>
      {text}
    </span>
  )
}
