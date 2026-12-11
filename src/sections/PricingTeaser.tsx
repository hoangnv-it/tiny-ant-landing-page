import { art } from '../components/art'
import Card from '../components/Card'
import Icon from '../components/icons'
import Img from '../components/Img'
import PriceTiers from '../components/PriceTiers'
import SectionTitle from '../components/SectionTitle'
import { home } from '../content/vi'

const { pricing, schools } = home

// Bảng giá rút gọn (link sang /bang-gia) + khối nhỏ "Nhà trường" (link sang /nha-truong).
// Kiến Nhỏ giơ ngón cái cạnh tiêu đề bảng giá (từ 768px).
export function PricingTeaser() {
  return (
    <section id="bang-gia" aria-labelledby="bang-gia-title" className="min-w-0">
      <div className="flex items-end justify-between gap-6">
        <SectionTitle id="bang-gia-title" eyebrow={pricing.eyebrow} lead={pricing.lead}>
          {pricing.title}
        </SectionTitle>
        <Img src={art['kien-ngon-cai']} alt="" sizes="96px" pictureClassName="hidden shrink-0 md:block" className="h-28 w-auto" />
      </div>
      <PriceTiers className="mt-6" />
      <MoreLink href="/bang-gia">{pricing.link}</MoreLink>
    </section>
  )
}

export function SchoolsNote() {
  return (
    <section id="nha-truong" aria-labelledby="nha-truong-title" className="min-w-0">
      <Card tone="info" className="h-full p-6">
        <Img src={art['lop-o-truong']} alt="" sizes="64px" className="size-16" />
        <h2 id="nha-truong-title" className="mt-4 text-h3 lg:text-h3-lg">
          {schools.title}
        </h2>
        <p className="mt-3 leading-relaxed text-ink-2">{schools.text}</p>
        <MoreLink href="/nha-truong">{schools.link}</MoreLink>
      </Card>
    </section>
  )
}

function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-ink hover:underline">
      {children}
      <Icon name="arrowForward" className="size-4" />
    </a>
  )
}
