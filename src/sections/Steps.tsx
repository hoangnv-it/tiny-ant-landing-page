import Icon, { type IconName } from '../components/icons'
import SectionTitle from '../components/SectionTitle'
import { home } from '../content/vi'

const { steps } = home

// "Bắt đầu trong 3 bước": 3 thẻ trắng, số thứ tự + icon trong ô brand-soft.
export default function Steps() {
  return (
    <section id="bat-dau" aria-labelledby="bat-dau-title" className="min-w-0">
      <SectionTitle id="bat-dau-title" eyebrow={steps.eyebrow} center>
        {steps.title}
      </SectionTitle>
      <ol className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6">
        {steps.items.map((s, i) => (
          <li key={s.title} className="rounded-card border border-line bg-white p-6 shadow-card">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand-ink">
                <Icon name={s.icon as IconName} className="size-6" />
              </span>
              <span aria-hidden="true" className="text-sm font-bold text-ink-3">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-4 text-h3">{s.title}</h3>
            <p className="mt-2 text-ink-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
