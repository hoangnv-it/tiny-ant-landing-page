import SectionTitle from '../components/SectionTitle'
import { home } from '../content/vi'

export type FaqContent = {
  eyebrow?: string
  title: string
  items: readonly { q: string; a: string }[]
}

// Câu hỏi thường gặp: <details>/<summary>, câu trả lời luôn có trong HTML prerender.
// Dấu + : thanh dọc xoay 90° khi mở, chồng lên thanh ngang thành dấu −.
export default function Faq({ faq = home.faq }: { faq?: FaqContent }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="min-w-0">
      <SectionTitle id="faq-title" eyebrow={faq.eyebrow}>
        {faq.title}
      </SectionTitle>
      <div className="mt-6 rounded-card border border-line bg-white px-5 shadow-card sm:px-6">
        {faq.items.map((item) => (
          <details key={item.q} className="group border-b border-line last:border-b-0">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-ink hover:text-brand-ink [&::-webkit-details-marker]:hidden">
              {item.q}
              <span aria-hidden="true" className="relative size-3.5 shrink-0 text-brand-ink">
                <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-current" />
                <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-current transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none" />
              </span>
            </summary>
            <p className="pr-8 pb-4 leading-relaxed text-ink-2">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
