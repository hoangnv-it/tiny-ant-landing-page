import { art, type ArtName } from '../components/art'
import { Sparkle } from '../components/Deco'
import Icon, { type IconName } from '../components/icons'
import Img from '../components/Img'
import PhoneFrame from '../components/PhoneFrame'
import SectionTitle from '../components/SectionTitle'
import { phoneShots, type PhoneShot } from '../components/shots'
import { home } from '../content/vi'

const { students } = home

// Mỗi thẻ một nền nhạt + điện thoại nghiêng nhẹ (chỉ ở khối học sinh; phần chủ trung tâm giữ thẳng)
const CARD_STYLES = [
  { bg: 'bg-info-soft', tilt: '-rotate-3' },
  { bg: 'bg-farm-soft', tilt: 'rotate-2' },
  { bg: 'bg-sun-soft', tilt: '-rotate-2' },
]

// Khối học sinh (nằm trong dải tím nhạt, Home.tsx): tranh cảnh thám hiểm của app (có Kiến Nhỏ),
// 3 màn điện thoại thật (Hành trình, Nông trại, Bạn bè), hàng vật thưởng có chữ.
export default function Students() {
  return (
    <section id="hoc-sinh" aria-labelledby="hoc-sinh-title" className="relative min-w-0">
      <div className="flex items-end justify-between gap-6">
        <SectionTitle id="hoc-sinh-title" eyebrow={students.eyebrow} tone="discovery" eyebrowWhite lead={students.lead}>
          {students.title}
        </SectionTitle>
        <div className="relative hidden shrink-0 md:block">
          <Sparkle className="deco-twinkle absolute -top-3 -left-3 z-10 size-6 text-sun" />
          <Img
            src={art['canh-tham-hiem']}
            alt=""
            sizes="(min-width: 1024px) 280px, 220px"
            className="h-auto w-56 rounded-card border-4 border-white lg:w-72"
          />
        </div>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {students.cards.map((c, i) => {
          const st = CARD_STYLES[i % CARD_STYLES.length]
          return (
            <article
              key={c.title}
              data-reveal
              className="group flex flex-col items-center rounded-card border border-line bg-white p-5 text-center shadow-card"
            >
              <div className={`flex w-full justify-center rounded-panel px-4 pt-6 pb-4 ${st.bg}`}>
                <PhoneFrame
                  src={phoneShots[c.shot as PhoneShot]}
                  alt={c.alt}
                  sizes="(min-width: 640px) 200px, 60vw"
                  className={`w-[56vw] max-w-48 transition-transform duration-300 group-hover:rotate-0 motion-reduce:transition-none ${st.tilt}`}
                />
              </div>
              <h3 className="mt-5 text-h3">{c.title}</h3>
              <p className="mt-2 text-body-sm text-ink-2">{c.text}</p>
            </article>
          )
        })}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-semibold text-ink">{students.rewardsLabel}</span>
          <ul className="flex flex-wrap gap-2">
            {students.rewards.map((r) => (
              <li key={r.label} className="flex min-h-11 items-center gap-2 rounded-full bg-white py-1 pr-4 pl-1.5 text-sm font-semibold text-ink">
                {'art' in r ? (
                  <Img src={art[r.art as ArtName]} alt="" sizes="32px" className="h-8 w-8 object-contain" />
                ) : (
                  <span className="grid size-8 place-items-center rounded-full bg-sun-soft text-warning-ink">
                    <Icon name={r.icon as IconName} className="size-5" />
                  </span>
                )}
                {r.label}
              </li>
            ))}
          </ul>
        </div>
        <a href="/hoc-sinh" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-discovery-ink hover:underline">
          {students.link}
          <Icon name="arrowForward" className="size-4" />
        </a>
      </div>
    </section>
  )
}
