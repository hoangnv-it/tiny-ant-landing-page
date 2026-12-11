import { art } from '../components/art'
import Icon from '../components/icons'
import Img from '../components/Img'
import { contact, demoAnchor, home } from '../content/vi'

const { cta } = home

// Khối đăng ký dùng thử cuối trang (id #dang-ky): nền trời, Kiến Nhỏ vẫy chào.
// Nút là link #dang-ky -> LeadModal mở pop-up. Tắt JS: hiện cách liên hệ trực tiếp.
export default function Cta() {
  return (
    <section id="dang-ky" aria-labelledby="dang-ky-title" className="min-w-0">
      <div className="flex h-full flex-col rounded-card border border-hero-sky bg-hero-sky/45 p-6 sm:p-8">
        <Img src={art['kien-reo']} alt="" sizes="110px" className="h-28 w-auto" />
        <h2 id="dang-ky-title" className="mt-4 text-h2">
          {cta.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-4 text-ink-2">{cta.lead}</p>

        <p className="nojs-only mt-6 rounded-panel bg-white p-4 text-ink">
          {cta.noJs}{' '}
          <a href={`tel:${contact.phone}`} className="font-semibold underline">
            {contact.phoneDisplay}
          </a>{' '}
          {cta.noJsOr}{' '}
          <a href={`mailto:${contact.email}`} className="font-semibold underline">
            {contact.email}
          </a>
          .
        </p>

        <a
          href={demoAnchor.slice(1)}
          data-position="cta"
          className="js-only mt-6 flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-brand px-4 py-2 text-center font-bold text-balance text-white transition-colors hover:bg-brand-hover"
        >
          {cta.button}
          <Icon name="arrowForward" className="size-5" />
        </a>
        <p className="mt-4 text-sm text-ink-2">{cta.note}</p>
      </div>
    </section>
  )
}
