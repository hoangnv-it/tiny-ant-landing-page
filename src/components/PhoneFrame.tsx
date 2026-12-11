import Img from './Img'

type Props = {
  src: ResponsivePicture
  alt: string
  sizes?: string
  className?: string
  priority?: boolean
}

// Khung điện thoại vẽ bằng CSS (viền mảnh màu ink), bên trong là ảnh chụp màn hình app.
export default function PhoneFrame({ src, alt, sizes = '260px', className = '', priority }: Props) {
  return (
    <div className={`rounded-phone bg-bezel p-1.5 shadow-floating ${className}`}>
      <div className="overflow-hidden rounded-phone-screen bg-white">
        <Img
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          pictureClassName="block"
          className="block h-auto w-full"
        />
      </div>
    </div>
  )
}
