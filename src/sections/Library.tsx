import { art, type ArtName } from '../components/art'
import Icon from '../components/icons'
import Img from '../components/Img'
import PhoneFrame from '../components/PhoneFrame'
import SectionTitle from '../components/SectionTitle'
import { phoneShots } from '../components/shots'
import { home } from '../content/vi'

const { library } = home

// "Kho bài có sẵn": 2 thẻ môn (hình môn học của app) + thẻ "Luyện như chơi" kèm ảnh màn làm bài.
export default function Library() {
  return (
    <section id="kho-bai" aria-labelledby="kho-bai-title" className="min-w-0">
      <div className="rounded-hero bg-brand-soft px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <SectionTitle id="kho-bai-title" eyebrow={library.eyebrow} eyebrowClassName="bg-white" lead={library.lead}>
          {library.title}
        </SectionTitle>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_1fr_auto]">
          {library.cards.map((c) => (
            <article key={c.title} className="rounded-card border border-line bg-white p-5 shadow-card sm:p-6">
              <Img src={art[c.art as ArtName]} alt="" sizes="80px" className="size-20" />
              <h3 className="mt-4 text-h3 lg:text-h3-lg">{c.title}</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-ink">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand-bright" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <article className="flex flex-col items-center gap-5 rounded-card border border-line bg-white p-5 shadow-card sm:flex-row sm:items-start lg:w-72 lg:flex-col lg:items-center">
            <PhoneFrame src={phoneShots.practice} alt={library.practiceAlt} sizes="200px" className="w-44 shrink-0 lg:w-48" />
            <div>
              <h3 className="flex items-center gap-2 text-h3">
                <Icon name="touch" className="size-6 text-brand-bright" />
                {library.practiceTitle}
              </h3>
              <p className="mt-2 text-body-sm text-ink-2">{library.practiceText}</p>
            </div>
          </article>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink">{library.note}</p>
          <a href="/kho-bai-tap-co-san" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-ink hover:underline">
            {library.link}
            <Icon name="arrowForward" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
