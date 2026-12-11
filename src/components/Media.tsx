import { art, type ArtName } from './art'
import BrowserFrame from './BrowserFrame'
import Img from './Img'
import PhoneFrame from './PhoneFrame'
import { desktopShots, isDesktopShot, phoneShots, type ShotName } from './shots'

/** Ảnh đi kèm một khối nội dung: ảnh chụp app thật, hoặc hình Kiến Nhỏ / minh hoạ của app (trang trí). */
export type MediaSpec = { kind: 'shot'; name: ShotName; alt: string } | { kind: 'art'; name: ArtName }

type Props = {
  media: MediaSpec
  /** Ảnh trên màn hình đầu (hero): tải ngay */
  priority?: boolean
  /** Class thêm cho khung điện thoại (ví dụ nghiêng nhẹ ở trang học sinh) */
  phoneClassName?: string
  className?: string
}

// Ảnh máy tính: khung trình duyệt. Ảnh điện thoại: khung điện thoại. Hình: đặt giữa trên nền brand-soft.
export default function Media({ media, priority, phoneClassName = '', className = '' }: Props) {
  if (media.kind === 'shot') {
    if (isDesktopShot(media.name)) {
      return (
        <BrowserFrame
          src={desktopShots[media.name]}
          alt={media.alt}
          priority={priority}
          sizes="(min-width: 1280px) 620px, (min-width: 1024px) 48vw, 92vw"
          className={className}
        />
      )
    }
    return (
      <div className={`flex justify-center ${className}`}>
        <PhoneFrame
          src={phoneShots[media.name]}
          alt={media.alt}
          priority={priority}
          sizes="(min-width: 768px) 260px, 64vw"
          className={`w-[64vw] max-w-65 ${phoneClassName}`}
        />
      </div>
    )
  }
  return (
    <div className={`grid min-h-64 place-items-center rounded-card bg-brand-soft p-8 ${className}`}>
      <Img src={art[media.name]} alt="" sizes="200px" className="h-48 w-auto" priority={priority} />
    </div>
  )
}
