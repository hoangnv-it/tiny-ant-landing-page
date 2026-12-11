import Icon from '../components/icons'
import Media from '../components/Media'
import SectionTitle, { Eyebrow } from '../components/SectionTitle'
import { home } from '../content/vi'

const { lifecycle } = home

// "Vòng đời một học viên tại trung tâm": các bước xếp so le chữ | ảnh app thật, đổi bên mỗi bước.
export default function Lifecycle() {
  return (
    <section id="vong-doi" aria-labelledby="vong-doi-title" className="min-w-0">
      <SectionTitle id="vong-doi-title" eyebrow={lifecycle.eyebrow} lead={lifecycle.lead} center>
        {lifecycle.title}
      </SectionTitle>

      <div className="mt-10 flex flex-col gap-6 lg:mt-14 lg:gap-8">
        {lifecycle.blocks.map((b, i) => {
          const phone = !['students', 'fees', 'timetable', 'overview', 'payroll'].includes(b.media.name)
          return (
            <article
              key={b.id}
              id={b.id}
              className={`grid items-center gap-8 rounded-card border border-line p-5 sm:p-8 lg:gap-12 lg:p-10 ${i % 2 ? 'bg-white' : 'bg-page'} ${phone ? 'lg:grid-cols-[1.3fr_1fr]' : 'lg:grid-cols-[1fr_1.25fr]'}`}
            >
              <div className={`min-w-0 ${i % 2 ? 'lg:order-2' : ''}`}>
                <Eyebrow>{b.step}</Eyebrow>
                <h2 className="text-h3 lg:text-h2">{b.title}</h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {b.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-ink">
                      <Icon name="checkCircle" className="mt-0.5 size-5 shrink-0 text-brand-bright" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-x-6">
                  {b.links.map((l) => (
                    <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-ink hover:underline">
                      {l.label}
                      <Icon name="arrowForward" className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
              <Media media={b.media} className={i % 2 ? 'lg:order-1' : ''} />
            </article>
          )
        })}
      </div>
    </section>
  )
}
