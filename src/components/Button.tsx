import type { ComponentPropsWithoutRef } from 'react'

type Variant = 'solid' | 'outline' | 'soft' | 'white'
type Size = 'md' | 'sm'

// Như Button của app (docs/thiet-ke-giao-dien.md mục 5.2): primary nền brand chữ trắng,
// secondary nền trắng viền line-strong. Landing cao hơn một chút (48px) cho nút kêu gọi.
const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl font-semibold transition-colors select-none'
const variants: Record<Variant, string> = {
  solid: 'bg-brand text-white hover:bg-brand-hover',
  outline: 'border border-line-strong bg-white text-ink hover:bg-row-hover',
  soft: 'bg-brand-soft text-brand-ink hover:bg-hero-sky',
  // Trên dải nền đậm (ink / brand)
  white: 'bg-white text-brand-ink hover:bg-brand-soft focus-visible:outline-white',
}
const sizes: Record<Size, string> = {
  md: 'min-h-12 px-6 text-base',
  sm: 'px-4 text-sm',
}

type Common = { variant?: Variant; size?: Size }
type AnchorProps = Common & ComponentPropsWithoutRef<'a'> & { href: string }
type ButtonProps = Common & ComponentPropsWithoutRef<'button'> & { href?: undefined }

// Có href thì render <a>.
export default function Button(props: AnchorProps | ButtonProps) {
  const { variant = 'solid', size = 'md', className = '', ...rest } = props
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  if (rest.href !== undefined) {
    return <a {...(rest as ComponentPropsWithoutRef<'a'>)} className={cls} />
  }
  return <button type="button" {...(rest as ComponentPropsWithoutRef<'button'>)} className={cls} />
}
