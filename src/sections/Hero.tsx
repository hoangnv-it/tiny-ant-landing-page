import { useRef } from 'react'
import { Head } from 'vite-react-ssg'
import fontLatin700 from '@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-700-normal.woff2?url'
import fontViet700 from '@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-700-normal.woff2?url'
import { art } from '../components/art'
import BrowserFrame from '../components/BrowserFrame'
import Button from '../components/Button'
import Callout from '../components/Callout'
import Container from '../components/Container'
import { Disc, Sparkle } from '../components/Deco'
import { Cloud } from '../components/DecoHome'
import Icon from '../components/icons'
import Img from '../components/Img'
import PhoneFrame from '../components/PhoneFrame'
import { Eyebrow } from '../components/SectionTitle'
import { desktopShots, phoneShots } from '../components/shots'
import ZaloButton from '../components/ZaloButton'
import { demoAnchor, heroVideoUrl, home } from '../content/vi'

const { hero } = home
const DESKTOP_SIZES = '(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 88vw'
const PHONE_SIZES = '(min-width: 1024px) 180px, 34vw'
// Màu dấu tích của 3 ý dưới nút (trang trí, mỗi ý một màu)
const POINT_COLORS = ['text-success', 'text-info', 'text-coral']

/** <link rel=preload> cho bản AVIF của ảnh hero */
function preloadImage(pic: ResponsivePicture, sizes: string, high = false) {
  const srcSet = pic.sources.avif
  if (!srcSet) return null
  return (
    <link
      rel="preload"
      as="image"
      type="image/avif"
      imageSrcSet={srcSet}
      imageSizes={sizes}
      {...(high ? { fetchpriority: 'high' } : {})}
    />
  )
}

// Hero: khung nền trời (hero-sky đặc) bo lớn như thẻ chào của app, có mặt trời, mây, ngôi sao phẳng.
// Trái: chữ (chữ nhấn có vệt bút vàng) + nút. Phải: ảnh Tổng quan trên máy tính chồng ảnh điện thoại
// của học sinh, 2 nhãn nổi chỉ số trong ảnh, Kiến Nhỏ chỉ tay đứng cạnh.
export default function Hero() {
  return (
    <section id="hero" className="pt-4 lg:pt-6">
      <Head>
        <link rel="preload" as="font" type="font/woff2" href={fontLatin700} crossOrigin="" />
        <link rel="preload" as="font" type="font/woff2" href={fontViet700} crossOrigin="" />
        {preloadImage(desktopShots.overview, DESKTOP_SIZES, true)}
        {preloadImage(phoneShots.home, PHONE_SIZES)}
      </Head>
      <Container>
        <div className="relative isolate overflow-hidden rounded-hero bg-hero-sky px-5 pt-8 pb-10 sm:px-8 lg:px-12 lg:py-14">
          {/* Trang trí: mặt trời góc phải, mây trắng, ngôi sao */}
          <Disc className="absolute -top-20 -right-20 -z-10 size-64 text-sun-soft lg:size-80" />
          <Disc className="absolute -top-6 -right-6 -z-10 size-28 text-sun lg:size-36" />
          <Cloud className="absolute top-6 left-[46%] -z-10 hidden w-28 text-white lg:block" />
          <Cloud className="absolute right-[-2rem] bottom-4 -z-10 w-32 text-white/80 lg:w-44" />
          <Sparkle className="deco-twinkle absolute top-10 right-[38%] hidden size-5 text-coral lg:block" />
          <Sparkle className="deco-twinkle deco-twinkle-late absolute bottom-[18%] left-[47%] hidden size-4 text-sun lg:block" />

          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
            <div className="min-w-0">
              <Eyebrow white>{hero.eyebrow}</Eyebrow>
              <h1 className="text-h1 lg:text-[2.5rem] lg:leading-[1.15] xl:text-[2.875rem]">
                {hero.titleLines.map((line) => (
                  <span key={line}>{line} </span>
                ))}
                <span className="marker text-brand-ink">{hero.titleAccent}</span>
              </h1>
              <p className="mt-5 text-lead text-ink-2 lg:text-lead-lg">{hero.lead}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={demoAnchor.slice(1)} data-position="hero">
                  {hero.primaryCta}
                  <Icon name="arrowForward" className="size-5" />
                </Button>
                <ZaloButton position="hero" />
                {heroVideoUrl && <VideoButton />}
              </div>

              <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold text-ink">
                {hero.points.map((p, i) => (
                  <li key={p} className="flex min-h-9 items-center gap-1.5 rounded-full bg-white py-1 pr-3.5 pl-2">
                    <Icon name="checkCircle" className={`size-5 ${POINT_COLORS[i % POINT_COLORS.length]}`} />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-start gap-2 text-sm text-ink-2">
                <Icon name="devices" className="mt-0.5 size-5 shrink-0" />
                {hero.note}
              </p>
            </div>

            <div className="relative pb-6 sm:pb-10 lg:pb-12">
              <Disc className="absolute top-[4%] left-[6%] -z-10 w-[78%] text-white/55" />
              <Callout {...hero.callouts[0]} tone="brand" className="top-[14%] -left-2 lg:-left-6" />
              <Callout {...hero.callouts[1]} tone="sun" className="right-[24%] bottom-[22%] lg:right-[26%]" />
              <BrowserFrame
                src={desktopShots.overview}
                alt={hero.overviewAlt}
                sizes={DESKTOP_SIZES}
                priority
                className="mr-[18%] lg:mr-[14%]"
              />
              <PhoneFrame
                src={phoneShots.home}
                alt={hero.phoneAlt}
                sizes={PHONE_SIZES}
                className="absolute right-0 bottom-0 w-[34%] max-w-48"
              />
              <Img
                src={art['kien-chi-tay']}
                alt=""
                sizes="120px"
                pictureClassName="deco-bob absolute -bottom-2 left-[-4%] hidden w-[22%] max-w-32 sm:block"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

// Chỉ render khi có heroVideoUrl. Iframe chỉ gắn src lúc mở để không tải sớm.
function VideoButton() {
  const ref = useRef<HTMLDialogElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const open = () => {
    if (frame.current) frame.current.src = heroVideoUrl
    ref.current?.showModal()
  }
  const close = () => {
    ref.current?.close()
    if (frame.current) frame.current.src = 'about:blank'
  }
  return (
    <>
      <Button variant="outline" onClick={open}>
        <Icon name="play" className="size-5" />
        {hero.secondaryCta}
      </Button>
      <dialog
        ref={ref}
        onClose={close}
        aria-label={hero.secondaryCta}
        className="m-auto w-[min(90vw,56rem)] rounded-panel bg-bezel p-0 backdrop:bg-bezel/70"
      >
        <button
          type="button"
          onClick={close}
          className="absolute top-2 right-2 z-10 rounded-full bg-white px-3 py-1 text-sm font-semibold text-ink"
        >
          {hero.videoClose}
        </button>
        <iframe ref={frame} title={hero.secondaryCta} className="aspect-video w-full" allow="autoplay; fullscreen" />
      </dialog>
    </>
  )
}
