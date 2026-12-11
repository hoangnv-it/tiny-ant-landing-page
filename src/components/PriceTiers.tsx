import type { ReactNode } from 'react'
import { priceUnit, pricingTiers } from '../content/vi'

type Props = {
  /** Thẻ tiêu đề mỗi gói (h3 ở trang có h2 bao ngoài) */
  heading?: 'h3' | 'p'
  /** Nội dung thêm dưới giá của mỗi gói (bảng giá đầy đủ: tính năng, nút đăng ký) */
  extra?: (index: number) => ReactNode
  className?: string
}

// Màu thanh giá của từng mức (thanh dài = giá cao; trang trí, aria-hidden)
const BAR_COLORS = ['bg-brand-bright', 'bg-info', 'bg-discovery', 'bg-success']

// 4 mức giá theo số học sinh, dùng ở trang chủ (rút gọn) và /bang-gia (đầy đủ).
// Giá là chữ lớn nhất của thẻ; mức đầu (trung tâm nhỏ) viền brand đậm, nền brand nhạt.
// Dưới giá có thanh nhỏ dài theo giá để thấy giá giảm dần khi trung tâm đông học sinh.
const maxPrice = Math.max(0, ...pricingTiers.map((t) => t.price ?? 0))

export default function PriceTiers({ heading: H = 'h3', extra, className = '' }: Props) {
  return (
    <ul className={`grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4 ${className}`}>
      {pricingTiers.map((t, i) => (
        <li
          key={t.name}
          className={`flex flex-col rounded-card p-4 shadow-card sm:p-5 ${i === 0 ? 'border-2 border-brand bg-brand-soft' : 'border border-line bg-white'}`}
        >
          <H className="text-sm font-semibold text-ink-2">{t.name}</H>
          {/* Chưa có giá thật (price: null) thì ẩn hẳn dòng giá */}
          {t.price !== null && (
            <p className="mt-2 text-ink">
              <span className="text-2xl font-bold tracking-tight lg:text-[1.75rem]">{t.price.toLocaleString('vi-VN')}</span>
              <span className="block text-xs text-ink-2">{priceUnit}</span>
            </p>
          )}
          {t.price !== null && maxPrice > 0 && (
            <span aria-hidden="true" className="mt-3 block h-1.5 rounded-full bg-track">
              <span
                className={`block h-full rounded-full ${BAR_COLORS[i % BAR_COLORS.length]}`}
                style={{ width: `${Math.round((t.price / maxPrice) * 100)}%` }}
              />
            </span>
          )}
          {extra?.(i)}
        </li>
      ))}
    </ul>
  )
}
