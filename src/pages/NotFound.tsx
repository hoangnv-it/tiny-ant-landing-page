import Button from '../components/Button'
import Container from '../components/Container'
import Icon from '../components/icons'
import { art } from '../components/art'
import Img from '../components/Img'
import { Eyebrow } from '../components/SectionTitle'
import Seo from '../components/Seo'
import {
  guidesPath,
  guidesPage,
  notFound,
  pageLinks,
  pricingPage,
  pricingPath,
} from '../content/vi'

// Trang 404 (dist/404.html, Cloudflare trả về cho đường dẫn không có). noindex, không vào sitemap.
const links = [
  ...pageLinks,
  { href: pricingPath, label: pricingPage.crumb, desc: pricingPage.lead },
  { href: guidesPath, label: guidesPage.crumb, desc: guidesPage.lead },
]

export function Component() {
  return (
    <>
      <Seo
        title={notFound.meta.title}
        description={notFound.meta.description}
        path="/404"
        noindex
      />
      <Container className="pt-6 pb-section">
        <div className="flex flex-col items-start gap-6 rounded-hero border border-hero-sky bg-hero-sky/45 px-5 py-8 sm:flex-row sm:items-center sm:px-10 sm:py-12">
          <Img src={art['kien-suy-nghi']} alt="" sizes="120px" className="h-36 w-auto" priority />
          <div>
            <Eyebrow className="bg-white">{notFound.lesson}</Eyebrow>
            <h1 className="text-h1 lg:text-h1-lg">{notFound.title}</h1>
            <p className="mt-4 max-w-2xl text-lead text-ink-2">{notFound.text}</p>
            <Button href="/" className="mt-6">
              {notFound.homeLink}
            </Button>
          </div>
        </div>

        <h2 className="mt-12 text-h2">{notFound.listTitle}</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group flex h-full items-center gap-3 rounded-card border border-line bg-white p-4 shadow-card hover:border-brand-bright"
              >
                <span className="flex-1">
                  <span className="block font-bold text-ink group-hover:underline">
                    {l.label}
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-sm text-ink-2">{l.desc}</span>
                </span>
                <Icon name="arrowForward" className="size-5 shrink-0 text-brand-ink" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </>
  )
}
