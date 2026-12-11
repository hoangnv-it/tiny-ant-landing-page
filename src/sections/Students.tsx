import { art } from '../components/art'
import Icon from '../components/icons'
import Img from '../components/Img'
import PhoneFrame from '../components/PhoneFrame'
import SectionTitle from '../components/SectionTitle'
import { phoneShots, type PhoneShot } from '../components/shots'
import { home } from '../content/vi'

const { students } = home

// Khối học sinh: 3 màn điện thoại thật (Hành trình, Nông trại, Bạn bè), Kiến Nhỏ tên lửa trang trí.
export default function Students() {
  return (
    <section id="hoc-sinh" aria-labelledby="hoc-sinh-title" className="relative min-w-0">
      <div className="flex items-end justify-between gap-6">
        <SectionTitle id="hoc-sinh-title" eyebrow={students.eyebrow} lead={students.lead}>
          {students.title}
        </SectionTitle>
        <Img src={art['kien-ten-lua']} alt="" sizes="128px" pictureClassName="hidden shrink-0 md:block" className="h-32 w-auto" />
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {students.cards.map((c) => (
          <article key={c.title} className="flex flex-col items-center rounded-card border border-line bg-page p-5 text-center">
            <PhoneFrame src={phoneShots[c.shot as PhoneShot]} alt={c.alt} sizes="(min-width: 640px) 200px, 60vw" className="w-[60vw] max-w-52" />
            <h3 className="mt-5 text-h3">{c.title}</h3>
            <p className="mt-2 text-body-sm text-ink-2">{c.text}</p>
          </article>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-ink">
          <Icon name="star" className="size-5 text-warning" />
          {students.extra}
        </p>
        <a href="/hoc-sinh" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-ink hover:underline">
          {students.link}
          <Icon name="arrowForward" className="size-4" />
        </a>
      </div>
    </section>
  )
}
