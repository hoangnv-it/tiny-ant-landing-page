import Button from '../components/Button'
import Container from '../components/Container'
import Icon from '../components/icons'
import PageHero from '../components/PageHero'
import Card from '../components/Card'
import PriceTiers from '../components/PriceTiers'
import SectionTitle from '../components/SectionTitle'
import Seo from '../components/Seo'
import { softwareApplication, subpageJsonLd } from '../lib/structuredData'
import FaqCtaSheet from '../sections/FaqCtaSheet'
import { demoAnchor, pricingPage as p, pricingPath, subpage } from '../content/vi'

const crumbs = [
  { name: subpage.home, href: '/' },
  { name: p.crumb, href: pricingPath },
]

// /bang-gia: 4 mức giá theo số học sinh (đồng/học sinh/tháng), tính năng có ở mọi mức, FAQ, đăng ký.
// SoftwareApplication ở đây tự có `offers` khi pricingTiers đã có giá thật (src/lib/structuredData.ts).
export function Component() {
  return (
    <>
      <Seo
        title={p.meta.title}
        description={p.meta.description}
        path={pricingPath}
        jsonLd={subpageJsonLd({
          path: pricingPath,
          title: p.meta.title,
          description: p.meta.description,
          crumbs,
          faq: p.faq.items,
          extra: [softwareApplication],
        })}
      />

      <PageHero
        crumbs={crumbs}
        lesson={p.lesson}
        title={p.title}
        lead={<p>{p.lead}</p>}
        position="bang-gia-hero"
      />

      <Container className="pb-section">
        <section id="cac-goi" aria-labelledby="cac-goi-title">
          <SectionTitle id="cac-goi-title">{p.tiersTitle}</SectionTitle>
          <PriceTiers
            className="mt-6"
            extra={(i) => (
              <>
                <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-success-ink">
                  <Icon name="checkCircle" className="size-4" />
                  {p.allFeatures}
                </p>
                <Button
                  href={demoAnchor}
                  size="sm"
                  data-position={`bang-gia-goi-${i + 1}`}
                  className="mt-4 w-full"
                >
                  {p.tierCta}
                </Button>
              </>
            )}
          />
          <p className="mt-4 text-sm text-ink-2">{p.tierNote}</p>
        </section>
      </Container>

      <Container className="pb-section">
        <section id="tinh-nang" aria-labelledby="tinh-nang-title">
          <SectionTitle id="tinh-nang-title" eyebrow={p.includedLesson}>
            {p.includedTitle}
          </SectionTitle>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {p.groups.map((g) => (
              <Card as="li" key={g.title} className="flex flex-col p-5">
                <h3 className="text-h3">{g.title}</h3>
                <ul className="mt-3 flex flex-1 flex-col gap-2">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-ink">
                      <Icon name="checkCircle" className="mt-0.5 size-4 shrink-0 text-brand-bright" />
                      {it}
                    </li>
                  ))}
                </ul>
                <a
                  href={g.href}
                  className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline"
                >
                  {p.groupLink}
                  <span className="sr-only">: {g.title}</span>
                  <Icon name="arrowForward" className="size-4" />
                </a>
              </Card>
            ))}
          </ul>
        </section>
      </Container>

      <FaqCtaSheet faq={{ eyebrow: subpage.faqLesson, title: p.faq.title, items: p.faq.items }} />
    </>
  )
}
