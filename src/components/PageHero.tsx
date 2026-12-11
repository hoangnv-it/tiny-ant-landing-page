import type { ReactNode } from 'react'
import Button from './Button'
import Container from './Container'
import { Disc, Sparkle } from './Deco'
import Icon from './icons'
import Media, { type MediaSpec } from './Media'
import { Eyebrow } from './SectionTitle'
import { tones, type Tone } from './tones'
import ZaloButton from './ZaloButton'
import { demoAnchor, home, subpage } from '../content/vi'

export type Crumb = { name: string; href: string }

/** Đường dẫn "Trang chủ › … › Trang này"; mục cuối là trang hiện tại (không phải link) */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label={subpage.breadcrumbLabel}>
      <ol className="flex flex-wrap items-center gap-x-2 text-sm text-ink-2">
        {items.map((c, i) =>
          i < items.length - 1 ? (
            <li key={c.href} className="flex items-center gap-x-2">
              <a href={c.href} className="inline-flex min-h-11 items-center hover:text-ink hover:underline">
                {c.name}
              </a>
              <span aria-hidden="true">›</span>
            </li>
          ) : (
            <li key={c.href} aria-current="page" className="py-3 font-semibold text-ink">
              {c.name}
            </li>
          ),
        )}
      </ol>
    </nav>
  )
}

type Props = {
  crumbs: Crumb[]
  /** Nhãn nhỏ phía trên h1 */
  lesson: string
  title: string
  lead: ReactNode
  media?: MediaSpec
  /** Ẩn 2 nút đăng ký / Zalo (trang chính sách, 404) */
  noCta?: boolean
  /** Vị trí nút cho data-position, ví dụ "quan-ly-hoc-phi-hero" */
  position: string
  /** Màu theo việc (FeaturePage.tsx pathTone). Không có: nền trời như trang chủ. */
  tone?: Tone
}

// Phần mở đầu của trang con: breadcrumb, rồi khung màu (nền nhạt theo việc, hoặc nền trời):
// nhãn, h1, đoạn mở đầu, 2 nút, ảnh bên phải (từ lg). Góc phải có mảng tròn và ngôi sao trang trí.
export default function PageHero({ crumbs, lesson, title, lead, media, noCta, position, tone }: Props) {
  const t = tone ? tones[tone] : null
  return (
    <Container className="pt-1 pb-section">
      <Breadcrumbs items={crumbs} />
      <div
        className={`relative isolate mt-1 grid gap-10 rounded-hero px-5 py-8 sm:px-8 lg:px-12 lg:py-12 ${t ? t.soft : 'bg-hero-sky'} ${media ? 'lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12' : ''}`}
      >
        {/* Lớp trang trí riêng, tự cắt mép (khung không overflow-hidden để chữ không bị coi là cắt) */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-hero">
          <Disc className={`absolute -top-20 -right-20 size-64 ${t ? `opacity-15 ${t.icon}` : 'text-sun-soft'}`} />
          <Disc className={`absolute -top-6 -right-6 size-24 ${t ? `opacity-40 ${t.icon}` : 'text-sun'}`} />
          <Sparkle className="deco-twinkle absolute bottom-8 left-[48%] hidden size-5 text-sun lg:block" />
        </div>
        <div className="min-w-0">
          <Eyebrow tone={tone} white>
            {lesson}
          </Eyebrow>
          <h1 className="text-h1 lg:text-h1-lg">{title}</h1>
          <div className="mt-5 max-w-3xl text-lead text-ink-2 lg:text-lead-lg">{lead}</div>
          {!noCta && (
            <>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={demoAnchor} data-position={position}>
                  {home.hero.primaryCta}
                  <Icon name="arrowForward" className="size-5" />
                </Button>
                <ZaloButton position={position} />
              </div>
              <p className="mt-5 text-sm text-ink-2">{home.hero.note}</p>
            </>
          )}
        </div>
        {media && <Media media={media} priority />}
      </div>
    </Container>
  )
}
