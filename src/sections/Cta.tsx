import { art } from '../components/art'
import { Sparkle } from '../components/Deco'
import Icon from '../components/icons'
import Img from '../components/Img'
import { contact, demoAnchor, home } from '../content/vi'

const { cta } = home

// Khối đăng ký dùng thử cuối trang (id #dang-ky): nền brand đặc, chữ trắng (4.6:1), nút trắng,
// Kiến Nhỏ reo, vài ngôi sao vàng. Là khối nổi nhất trang (docs/giao-dien-sinh-dong-plan.md mục 6).
// Nút là link #dang-ky -> LeadModal mở pop-up. Tắt JS: hiện cách liên hệ trực tiếp.
export default function Cta() {
  return (
    <section id="dang-ky" aria-labelledby="dang-ky-title" className="min-w-0">
      <div className="relative isolate flex h-full flex-col overflow-hidden rounded-card bg-brand p-6 sm:p-8">
        <Sparkle className="deco-twinkle absolute top-6 right-8 -z-10 size-7 text-sun" />
        <Sparkle className="deco-twinkle deco-twinkle-late absolute top-24 right-24 -z-10 size-4 text-sun" />
        <Sparkle className="deco-twinkle absolute right-6 bottom-28 -z-10 size-5 text-white/40" />
        <Img src={art['kien-reo']} alt="" sizes="128px" pictureClassName="deco-bob" className="h-32 w-auto" />
        <h2 id="dang-ky-title" className="mt-4 text-h2 text-white">
          {cta.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-4 text-white">{cta.lead}</p>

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
          className="js-only mt-6 flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-2 text-center font-bold text-balance text-brand-ink transition-colors hover:bg-brand-soft focus-visible:outline-white"
        >
          {cta.button}
          <Icon name="arrowForward" className="size-5" />
        </a>
        <p className="mt-4 text-sm text-white">{cta.note}</p>
      </div>
    </section>
  )
}
