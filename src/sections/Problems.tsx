import Icon, { type IconName } from '../components/icons'
import SectionTitle from '../components/SectionTitle'
import { tones, type Tone } from '../components/tones'
import { home } from '../content/vi'

const { problems } = home

// "Có quen không?" — 6 nỗi vất vả của chủ trung tâm, mỗi ý một ô có icon tô theo màu việc
// (tones.ts), để khách quen màu trước khi đọc Vòng đời.
export default function Problems() {
  return (
    <section id="van-de" aria-labelledby="van-de-title" className="min-w-0">
      <SectionTitle id="van-de-title" eyebrow={problems.eyebrow}>
        {problems.title}
      </SectionTitle>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {problems.items.map((item) => (
          <li key={item.text} data-reveal className="flex gap-3 rounded-panel border border-line bg-white p-4 shadow-card">
            <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tones[item.tone as Tone].chip}`}>
              <Icon name={item.icon as IconName} className="size-5" />
            </span>
            <span className="text-ink">{item.text}</span>
          </li>
        ))}
      </ul>
      <a href="#vong-doi" className="mt-4 inline-flex min-h-11 items-start gap-2 py-2.5 font-semibold text-brand-ink hover:underline">
        {problems.conclusion}
        <Icon name="arrowForward" className="mt-0.5 size-5 shrink-0" />
      </a>
    </section>
  )
}
