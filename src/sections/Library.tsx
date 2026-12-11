import { art, type ArtName } from '../components/art'
import { Sparkle } from '../components/Deco'
import Icon from '../components/icons'
import Img from '../components/Img'
import PhoneFrame from '../components/PhoneFrame'
import SectionTitle from '../components/SectionTitle'
import { phoneShots } from '../components/shots'
import { home } from '../content/vi'

const { library } = home

// Viền trên + dấu tích của từng thẻ môn: Tiếng Anh xanh dương, KHTN xanh lá
const CARD_TONES = [
  { border: 'border-t-info', icon: 'text-info' },
  { border: 'border-t-success', icon: 'text-success' },
]

// "Kho bài có sẵn" (nằm trong dải vàng nhạt, Home.tsx): 2 thẻ môn (hình môn học của app, viền trên
// theo màu môn) + thẻ "Luyện như chơi" kèm ảnh màn làm bài. Kiến Nhỏ đọc sách ở góc phải tiêu đề.
export default function Library() {
  return (
    <section id="kho-bai" aria-labelledby="kho-bai-title" className="relative min-w-0">
      <div className="flex items-end justify-between gap-6">
        <SectionTitle id="kho-bai-title" eyebrow={library.eyebrow} tone="sun" eyebrowWhite lead={library.lead}>
          {library.title}
        </SectionTitle>
        <div className="relative hidden shrink-0 md:block">
          <Sparkle className="deco-twinkle absolute -top-2 -left-6 size-5 text-sun" />
          <Img src={art['kien-doc']} alt="" sizes="110px" className="h-28 w-auto" />
        </div>
      </div>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_1fr_auto]">
        {library.cards.map((c, i) => {
          const tone = CARD_TONES[i % CARD_TONES.length]
          return (
            <article
              key={c.title}
              data-reveal
              className={`rounded-card border border-t-4 border-line bg-white p-5 shadow-card sm:p-6 ${tone.border}`}
            >
              <Img src={art[c.art as ArtName]} alt="" sizes="96px" className="size-24" />
              <h3 className="mt-4 text-h3 lg:text-h3-lg">{c.title}</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-ink">
                    <Icon name="check" className={`mt-0.5 size-5 shrink-0 ${tone.icon}`} />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
        <article
          data-reveal
          className="flex flex-col items-center gap-5 rounded-card border border-t-4 border-line border-t-sun bg-white p-5 shadow-card sm:flex-row sm:items-start lg:w-72 lg:flex-col lg:items-center"
        >
          <PhoneFrame src={phoneShots.practice} alt={library.practiceAlt} sizes="200px" className="w-44 shrink-0 lg:w-48" />
          <div>
            <h3 className="flex items-center gap-2 text-h3">
              <Icon name="touch" className="size-6 text-warning" />
              {library.practiceTitle}
            </h3>
            <p className="mt-2 text-body-sm text-ink-2">{library.practiceText}</p>
          </div>
        </article>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-3 text-sm font-semibold text-ink">
          {/* Môn đang bổ sung: hình môn Toán, Văn của app, mờ đi */}
          <span className="flex shrink-0 -space-x-2 opacity-60" aria-hidden="true">
            <Img src={art['mon-toan']} alt="" sizes="40px" className="size-10" />
            <Img src={art['mon-van']} alt="" sizes="40px" className="size-10" />
          </span>
          {library.note}
        </p>
        <a href="/kho-bai-tap-co-san" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-warning-ink hover:underline">
          {library.link}
          <Icon name="arrowForward" className="size-4" />
        </a>
      </div>
    </section>
  )
}
