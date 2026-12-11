import { art } from '../components/art'
import Callout from '../components/Callout'
import { Disc } from '../components/Deco'
import { Dots } from '../components/DecoHome'
import Icon from '../components/icons'
import Img from '../components/Img'
import Media from '../components/Media'
import SectionTitle, { Eyebrow } from '../components/SectionTitle'
import { tones, type Tone } from '../components/tones'
import { home } from '../content/vi'

const { lifecycle } = home

/** Màu của từng bước (theo id khối trong vi.ts) — docs/giao-dien-sinh-dong-plan.md mục 3.2 */
const stepTone: Record<string, Tone> = {
  'tuyen-sinh': 'coral',
  'van-hanh-lop': 'brand',
  'hoc-phi': 'sun',
  'giao-vien': 'info',
  'phu-huynh': 'success',
  'hoc-sinh': 'discovery',
  'chu-trung-tam': 'ink',
}

// Thanh tiến độ (index.css .rail-dot): biến màu của chấm, tên view-timeline của từng bước.
// Viết đủ chữ để Tailwind quét được.
const railVars: Record<Tone, string> = {
  coral: '[--tone:var(--color-coral)] [--tone-soft:var(--color-coral-soft)]',
  brand: '[--tone:var(--color-brand-bright)] [--tone-soft:var(--color-brand-soft)]',
  sun: '[--tone:var(--color-sun)] [--tone-soft:var(--color-sun-soft)]',
  info: '[--tone:var(--color-info)] [--tone-soft:var(--color-info-soft)]',
  success: '[--tone:var(--color-success)] [--tone-soft:var(--color-success-soft)]',
  discovery: '[--tone:var(--color-discovery)] [--tone-soft:var(--color-discovery-soft)]',
  ink: '[--tone:var(--color-ink)] [--tone-soft:var(--color-track)]',
}
const stepTimeline = [
  '[view-timeline-name:--step-1]',
  '[view-timeline-name:--step-2]',
  '[view-timeline-name:--step-3]',
  '[view-timeline-name:--step-4]',
  '[view-timeline-name:--step-5]',
  '[view-timeline-name:--step-6]',
  '[view-timeline-name:--step-7]',
]
const railTimeline = [
  '[animation-timeline:--step-1]',
  '[animation-timeline:--step-2]',
  '[animation-timeline:--step-3]',
  '[animation-timeline:--step-4]',
  '[animation-timeline:--step-5]',
  '[animation-timeline:--step-6]',
  '[animation-timeline:--step-7]',
]

/** "Bước 1 · Tuyển sinh" -> "Tuyển sinh" (nhãn ngắn cho thanh tiến độ) */
const shortLabel = (step: string) => step.split('·').pop()!.trim()

// "Vòng đời một học viên tại trung tâm": mỗi bước một màu theo việc (stepTone bên dưới).
// Thẻ trắng: chữ | ảnh app thật đặt trên mảng màu nhạt của bước, 2 nhãn nổi; đổi bên mỗi bước.
// Từ 1536px (đủ chỗ, ảnh không bị thu nhỏ) có thanh tiến độ dính bên trái: chấm của bước đang đọc sáng lên (CSS scroll-driven,
// index.css .rail-dot; trình duyệt chưa hỗ trợ thì chỉ là danh sách link).
export default function Lifecycle() {
  return (
    <section id="vong-doi" aria-labelledby="vong-doi-title" className="min-w-0">
      <SectionTitle id="vong-doi-title" eyebrow={lifecycle.eyebrow} lead={lifecycle.lead} center>
        {lifecycle.title}
      </SectionTitle>

      <div className="mt-10 [timeline-scope:--step-1,--step-2,--step-3,--step-4,--step-5,--step-6,--step-7] lg:mt-14 2xl:grid 2xl:grid-cols-[11rem_1fr] 2xl:gap-8">
        <nav aria-label={lifecycle.railLabel} className="hidden 2xl:block">
          <ol className="sticky top-[calc(var(--spacing-header)+2rem)] flex flex-col gap-1">
            {lifecycle.blocks.map((b, i) => {
              return (
                <li key={b.id}>
                  <a
                    href={`#${b.id}`}
                    className="flex min-h-11 items-center gap-3 rounded-xl px-2 text-sm font-semibold text-ink hover:bg-row-hover"
                  >
                    <span
                      aria-hidden="true"
                      className={`rail-dot grid size-8 shrink-0 place-items-center rounded-full border-2 bg-white text-sm font-bold ${railVars[stepTone[b.id]]} ${railTimeline[i]}`}
                    >
                      {i + 1}
                    </span>
                    {shortLabel(b.step)}
                  </a>
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
          {lifecycle.blocks.map((b, i) => {
            const t = tones[stepTone[b.id]]
            const phone = !['students', 'fees', 'timetable', 'overview', 'payroll'].includes(b.media.name)
            return (
              <article
                key={b.id}
                id={b.id}
                className={`grid items-center gap-8 rounded-card border border-line bg-white p-5 shadow-card sm:p-8 lg:gap-12 lg:p-10 ${stepTimeline[i]} ${phone ? 'lg:grid-cols-[1.3fr_1fr]' : 'lg:grid-cols-[1fr_1.4fr]'}`}
              >
                <div className={`min-w-0 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <div className="mb-3 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`grid size-11 shrink-0 place-items-center rounded-2xl text-xl font-bold ${t.fill} ${t.onFill}`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Eyebrow tone={stepTone[b.id]} className="mb-0!">
                      {shortLabel(b.step)}
                    </Eyebrow>
                  </div>
                  <h2 className="text-h3 lg:text-h2">{b.title}</h2>
                  <ul className="mt-5 flex flex-col gap-3">
                    {b.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-ink">
                        <Icon name="checkCircle" className={`mt-0.5 size-5 shrink-0 ${t.icon}`} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-x-6">
                    {b.links.map((l) => (
                      <a key={l.href} href={l.href} className={`inline-flex min-h-11 items-center gap-1.5 font-semibold hover:underline ${t.ink}`}>
                        {l.label}
                        <Icon name="arrowForward" className="size-4" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Ảnh trên mảng màu nhạt của bước, chấm và mảng tròn trang trí, 2 nhãn nổi */}
                <div className={`relative isolate min-w-0 rounded-panel p-4 sm:p-6 ${t.soft} ${i % 2 ? 'lg:order-1' : ''}`}>
                  <div className="absolute inset-0 -z-10 overflow-hidden rounded-panel">
                    <Disc className={`absolute -right-10 -bottom-10 size-40 opacity-25 ${t.icon}`} />
                    <Dots className={`absolute top-3 left-3 w-16 opacity-50 ${t.icon}`} />
                  </div>
                  {b.id === 'hoc-sinh' && (
                    <Img
                      src={art['vat-sao']}
                      alt=""
                      sizes="56px"
                      pictureClassName="deco-bob absolute top-6 right-6 hidden sm:block"
                      className="h-auto w-14"
                    />
                  )}
                  <Callout {...b.callouts[0]} tone={stepTone[b.id]} className="-top-4 left-4 lg:-left-4" />
                  <Callout {...b.callouts[1]} tone={stepTone[b.id]} className="right-4 -bottom-4 lg:-right-4" />
                  <Media media={b.media} />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
