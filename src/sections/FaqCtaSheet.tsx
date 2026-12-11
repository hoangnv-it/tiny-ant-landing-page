import Container from '../components/Container'
import Cta from './Cta'
import Faq, { type FaqContent } from './Faq'

// Hàng cuối của mọi trang: FAQ | khối đăng ký. Cạnh nhau từ 1024px.
// faq={null}: không có FAQ (bài hướng dẫn), chỉ còn khối đăng ký.
export default function FaqCtaSheet({ faq }: { faq?: FaqContent | null }) {
  return (
    <Container id="hang-4">
      <div className={`grid gap-section lg:gap-10 [&>*]:min-w-0 ${faq === null ? 'mx-auto max-w-2xl' : 'lg:grid-cols-[1.6fr_1fr] lg:items-start'}`}>
        {faq !== null && <Faq faq={faq} />}
        <div className="lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)]">
          <Cta />
        </div>
      </div>
    </Container>
  )
}
