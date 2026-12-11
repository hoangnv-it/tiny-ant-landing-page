import Img from './Img'

type Props = {
  src: ResponsivePicture
  alt: string
  sizes?: string
  className?: string
  priority?: boolean
}

// Khung cửa sổ trình duyệt (thanh trên có 3 chấm) cho ảnh chụp app trên máy tính.
export default function BrowserFrame({ src, alt, sizes = '(min-width: 1024px) 720px, 100vw', className = '', priority }: Props) {
  return (
    <div className={`overflow-hidden rounded-panel border border-line bg-white shadow-floating ${className}`}>
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-line bg-subtle px-3">
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
      </div>
      <Img src={src} alt={alt} sizes={sizes} priority={priority} pictureClassName="block" className="block h-auto w-full" />
    </div>
  )
}
