import Container from '../components/Container'
import Icon from '../components/icons'
import Media from '../components/Media'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import Seo from '../components/Seo'
import { tones, type Tone } from '../components/tones'
import { subpageJsonLd } from '../lib/structuredData'
import FaqCtaSheet from '../sections/FaqCtaSheet'
import type { FeatureContent } from '../content/types'
import { pageLinks, subpage } from '../content/vi'

// Khuôn trang tính năng / đối tượng: mở đầu (nỗi đau) -> 3–5 phần tính năng (h2) -> cách dùng
// -> 2 trang liên quan -> FAQ riêng + khối đăng ký. Nội dung: src/content/features/<trang>.ts
// Màu theo việc (pathTone): khung mở đầu, mảng sau ảnh, dấu tích, số bước, viền link liên quan.
// Trang học sinh (discovery) cho điện thoại nghiêng nhẹ.
/** Màu của trang theo đường dẫn (docs/giao-dien-sinh-dong-plan.md mục 3.2). Không có: nền trời mặc định. */
const pathTone: Record<string, Tone> = {
  '/kiem-tra-dau-vao': 'coral',
  '/diem-danh-hoc-sinh': 'brand',
  '/giao-bai-tap-online': 'brand',
  '/quan-ly-hoc-phi': 'sun',
  '/kho-bai-tap-co-san': 'sun',
  '/xep-lich-day': 'info',
  '/tinh-luong-giao-vien': 'info',
  '/nha-truong': 'info',
  '/bao-cao-phu-huynh': 'success',
  '/hoc-sinh': 'discovery',
}

export default function FeaturePage({ content: c }: { content: FeatureContent }) {
  const crumbs = [
    { name: subpage.home, href: '/' },
    { name: c.crumb, href: c.path },
  ]
  const related = c.related.map((href) => pageLinks.find((p) => p.href === href)!)
  const position = c.path.slice(1)
  const tone = pathTone[c.path] ?? 'brand'
  const t = tones[tone]
  const playful = tone === 'discovery'

  return (
    <>
      <Seo
        title={c.meta.title}
        description={c.meta.description}
        path={c.path}
        jsonLd={subpageJsonLd({
          path: c.path,
          title: c.meta.title,
          description: c.meta.description,
          crumbs,
          faq: c.faq.items,
        })}
      />

      <PageHero
        crumbs={crumbs}
        lesson={c.hero.lesson}
        title={c.hero.title}
        lead={<p>{c.hero.lead}</p>}
        media={c.hero.media}
        position={`${position}-hero`}
        tone={pathTone[c.path]}
      />

      <Container className="pb-section">
        <section id="van-de" aria-labelledby="van-de-title" className="max-w-3xl">
          <SectionTitle id="van-de-title" eyebrow={subpage.painsLesson}>
            {c.pains.title}
          </SectionTitle>
          <ul className="mt-6 flex flex-col gap-3">
            {c.pains.items.map((p) => (
              <li key={p} className="flex gap-3 rounded-panel border border-line bg-white p-4 text-ink shadow-card">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-warning-soft text-warning-ink">
                  <Icon name="warning" className="size-4" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </section>
      </Container>

      {c.sections.map((s, i) => (
        <Container key={s.id} className="pb-section">
          <section
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className={
              s.media
                ? 'grid gap-8 rounded-card border border-line bg-white p-5 shadow-card sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-10'
                : 'max-w-3xl'
            }
          >
            <div className="min-w-0">
              <SectionTitle id={`${s.id}-title`}>{s.title}</SectionTitle>
              {s.text.map((t) => (
                <p key={t} className="mt-4 leading-relaxed text-ink-2 lg:text-lg">
                  {t}
                </p>
              ))}
              {s.points && (
                <ul className="mt-5 flex flex-col gap-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-ink">
                      <Icon name="checkCircle" className={`mt-0.5 size-5 shrink-0 ${t.icon}`} />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {s.media && (
              <div className={`min-w-0 rounded-panel p-4 sm:p-6 ${t.soft} ${i % 2 ? 'lg:order-first' : ''}`}>
                <Media media={s.media} phoneClassName={playful ? (i % 2 ? 'rotate-2' : '-rotate-2') : ''} />
              </div>
            )}
          </section>
        </Container>
      ))}

      <Container className="pb-section">
        <section id="cach-dung" aria-labelledby="cach-dung-title">
          <SectionTitle id="cach-dung-title" eyebrow={subpage.howToLesson}>
            {c.howTo.title}
          </SectionTitle>
          <ol
            className={`mt-7 grid gap-4 sm:grid-cols-2 ${c.howTo.steps.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}
          >
            {c.howTo.steps.map((step, i) => (
              <li key={step.title} className="rounded-card border border-line bg-white p-5 shadow-card">
                <span
                  aria-hidden="true"
                  className={`grid size-10 place-items-center rounded-xl text-lg font-bold ${t.fill} ${t.onFill}`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-h3">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </Container>

      <Container className="pb-section">
        <section id="lien-quan" aria-labelledby="lien-quan-title">
          <SectionTitle id="lien-quan-title" eyebrow={subpage.relatedLesson}>
            {subpage.relatedTitle}
          </SectionTitle>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {related.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  className={`group flex h-full items-center gap-4 rounded-card border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${t.hoverBorder}`}
                >
                  <span className="flex-1">
                    <span className="block text-h3 font-bold text-ink group-hover:underline">
                      {r.label}
                    </span>
                    <span className="mt-1 block text-sm text-ink-2">{r.desc}</span>
                  </span>
                  <Icon name="arrowForward" className="size-6 shrink-0 text-brand-ink" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <FaqCtaSheet faq={{ eyebrow: subpage.faqLesson, title: c.faq.title, items: c.faq.items }} />
    </>
  )
}
