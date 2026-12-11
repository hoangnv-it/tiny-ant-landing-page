import { art } from '../components/art'
import Button from '../components/Button'
import { Sparkle } from '../components/Deco'
import { Trail } from '../components/DecoHome'
import Icon, { type IconName } from '../components/icons'
import Img from '../components/Img'
import SectionTitle from '../components/SectionTitle'
import { tones, type Tone } from '../components/tones'
import { demoAnchor, home } from '../content/vi'

const { steps, hero } = home

// Màu số thứ tự của 3 bước
const STEP_TONES: Tone[] = ['sun', 'brand', 'coral']

// "Bắt đầu trong 3 bước" (nằm trong dải xanh đậm, Home.tsx): điểm dừng của trang.
// 3 thẻ trắng có số tô màu; từ 768px có đường nét đứt phía trên, Kiến Nhỏ tên lửa bay dọc đường
// khi cuộn tới (index.css .steps-ant). Nút đăng ký trắng ngay dưới.
export default function Steps() {
  return (
    <section id="bat-dau" aria-labelledby="bat-dau-title" className="relative min-w-0">
      <Sparkle className="deco-twinkle absolute top-2 left-[8%] hidden size-6 text-sun md:block" />
      <Sparkle className="deco-twinkle deco-twinkle-late absolute top-16 right-[10%] hidden size-4 text-coral md:block" />
      <SectionTitle id="bat-dau-title" eyebrow={steps.eyebrow} center onDark>
        {steps.title}
      </SectionTitle>

      <div className="relative mt-8 md:mt-28">
        <div aria-hidden="true" className="absolute inset-x-[8%] -top-24 hidden h-20 md:block">
          <Trail className="absolute inset-x-0 top-6 h-14 w-full text-white/40" />
          <Img
            src={art['kien-ten-lua']}
            alt=""
            sizes="80px"
            pictureClassName="steps-ant absolute top-0 [--ant-w:5rem]"
            className="h-auto w-20"
          />
        </div>

        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {steps.items.map((s, i) => {
            const t = tones[STEP_TONES[i % STEP_TONES.length]]
            return (
              <li key={s.title} data-reveal className="rounded-card bg-white p-6">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className={`grid size-12 place-items-center rounded-2xl text-xl font-bold ${t.fill} ${t.onFill}`}>
                    {i + 1}
                  </span>
                  <span className={`grid size-12 place-items-center rounded-xl ${t.chip}`}>
                    <Icon name={s.icon as IconName} className="size-6" />
                  </span>
                </div>
                <h3 className="mt-4 text-h3">{s.title}</h3>
                <p className="mt-2 text-ink-2">{s.text}</p>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="mt-8 flex justify-center">
        <Button href={demoAnchor.slice(1)} variant="white" data-position="steps">
          {hero.primaryCta}
          <Icon name="arrowForward" className="size-5" />
        </Button>
      </div>
    </section>
  )
}
