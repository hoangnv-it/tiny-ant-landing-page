import Container from '../components/Container'
import Card from '../components/Card'
import SectionTitle from '../components/SectionTitle'
import { home } from '../content/vi'

// Bật khi đã có cảm nhận thật của trung tâm đang dùng (có sự đồng ý), thay hết [[TODO]] trong vi.ts.
// Đang tắt: phần này không render, không có trong HTML.
export const SHOW_TESTIMONIALS: boolean = false

const { testimonials } = home

export default function Testimonials() {
  if (!SHOW_TESTIMONIALS) return null
  return (
    <Container className="pt-section lg:pt-section-lg">
      <section id="cam-nhan" aria-labelledby="cam-nhan-title">
        <SectionTitle id="cam-nhan-title" eyebrow={testimonials.eyebrow}>
          {testimonials.title}
        </SectionTitle>
        <ul className="mt-7 grid gap-4 md:grid-cols-3">
          {testimonials.items.map((t, i) => (
            <Card as="li" key={i} className="flex flex-col p-5">
              <blockquote className="flex-1 leading-relaxed text-ink">“{t.quote}”</blockquote>
              <p className="mt-4 font-semibold text-ink">{t.name}</p>
              <p className="text-sm text-ink-2">{t.center}</p>
            </Card>
          ))}
        </ul>
      </section>
    </Container>
  )
}
