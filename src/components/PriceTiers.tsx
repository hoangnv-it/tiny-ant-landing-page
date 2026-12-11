import type { ReactNode } from 'react'
import { priceUnit, pricingTiers } from '../content/vi'

type Props = {
  /** Thẻ tiêu đề mỗi gói (h3 ở trang có h2 bao ngoài) */
  heading?: 'h3' | 'p'
  /** Nội dung thêm dưới giá của mỗi gói (bảng giá đầy đủ: tính năng, nút đăng ký) */
  extra?: (index: number) => ReactNode
  className?: string
}

// 4 mức giá theo số học sinh, dùng ở trang chủ (rút gọn) và /bang-gia (đầy đủ).
// Giá là chữ lớn nhất của thẻ; mức đầu (trung tâm nhỏ, đông khách nhất) viền brand.
export default function PriceTiers({ heading: H = 'h3', extra, className = '' }: Props) {
  return (
    <ul className={`grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4 ${className}`}>
      {pricingTiers.map((t, i) => (
        <li
          key={t.name}
          className={`flex flex-col rounded-card border bg-white p-4 shadow-card sm:p-5 ${i === 0 ? 'border-brand-bright' : 'border-line'}`}
        >
          <H className="text-sm font-semibold text-ink-2">{t.name}</H>
          {/* Chưa có giá thật (price: null) thì ẩn hẳn dòng giá */}
          {t.price !== null && (
            <p className="mt-2 text-ink">
              <span className="text-2xl font-bold tracking-tight lg:text-[1.75rem]">{t.price.toLocaleString('vi-VN')}</span>
              <span className="block text-xs text-ink-2">{priceUnit}</span>
            </p>
          )}
          {extra?.(i)}
        </li>
      ))}
    </ul>
  )
}
