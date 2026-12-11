// Màu theo việc của trung tâm (docs/giao-dien-sinh-dong-plan.md mục 3.2).
// Mỗi việc một màu, dùng chung cho bước Vòng đời (Lifecycle.tsx) và trang tính năng (FeaturePage.tsx).
// Lớp Tailwind viết đủ chữ ở đây (không ghép chuỗi) để Tailwind quét được. File này nằm trong JS
// của mọi trang: chỉ giữ phần dùng chung, giữ gọn (ngân sách JS < 80 KB).
// Chữ luôn dùng bản *-ink (sun dùng warning-ink); màu tươi chỉ tô icon, viền, mảng.

export type Tone = 'coral' | 'brand' | 'sun' | 'info' | 'success' | 'discovery' | 'ink'

type ToneClasses = {
  /** Nhãn nhỏ / ô icon: nền nhạt, chữ đậm */
  chip: string
  /** Màu tô icon / dấu tích trên nền trắng */
  icon: string
  /** Nền nhạt cho mảng sau ảnh, khung mở đầu trang */
  soft: string
  /** Mảng màu đặc (số thứ tự lớn) */
  fill: string
  /** Màu chữ trên mảng fill: ink trên màu sáng, trắng trên màu đậm (đạt 3:1 chữ lớn) */
  onFill: string
  /** Chữ link / chữ nhấn */
  ink: string
  /** Viền khi rê chuột (thẻ link) */
  hoverBorder: string
}

export const tones: Record<Tone, ToneClasses> = {
  coral: {
    chip: 'bg-coral-soft text-coral-ink',
    icon: 'text-coral',
    soft: 'bg-coral-soft',
    fill: 'bg-coral',
    onFill: 'text-ink',
    ink: 'text-coral-ink',
    hoverBorder: 'hover:border-coral',
  },
  brand: {
    chip: 'bg-brand-soft text-brand-ink',
    icon: 'text-brand-bright',
    soft: 'bg-brand-soft',
    fill: 'bg-brand-bright',
    onFill: 'text-ink',
    ink: 'text-brand-ink',
    hoverBorder: 'hover:border-brand-bright',
  },
  sun: {
    chip: 'bg-sun-soft text-warning-ink',
    icon: 'text-warning',
    soft: 'bg-sun-soft',
    fill: 'bg-sun',
    onFill: 'text-ink',
    ink: 'text-warning-ink',
    hoverBorder: 'hover:border-sun',
  },
  info: {
    chip: 'bg-info-soft text-info-ink',
    icon: 'text-info',
    soft: 'bg-info-soft',
    fill: 'bg-info',
    onFill: 'text-white',
    ink: 'text-info-ink',
    hoverBorder: 'hover:border-info',
  },
  success: {
    chip: 'bg-success-soft text-success-ink',
    icon: 'text-success',
    soft: 'bg-success-soft',
    fill: 'bg-success',
    onFill: 'text-white',
    ink: 'text-success-ink',
    hoverBorder: 'hover:border-success',
  },
  discovery: {
    chip: 'bg-discovery-soft text-discovery-ink',
    icon: 'text-discovery',
    soft: 'bg-discovery-soft',
    fill: 'bg-discovery',
    onFill: 'text-white',
    ink: 'text-discovery-ink',
    hoverBorder: 'hover:border-discovery',
  },
  ink: {
    chip: 'bg-track text-ink',
    icon: 'text-ink',
    soft: 'bg-track',
    fill: 'bg-ink',
    onFill: 'text-white',
    ink: 'text-ink',
    hoverBorder: 'hover:border-ink',
  },
}
