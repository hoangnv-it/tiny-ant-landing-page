import { Link } from 'react-router-dom'
import Img from './Img'
import antMark from '../assets/brand/logo-dau.webp?w=40;80&responsive'
import { site } from '../content/vi'

// Logo = đầu Kiến Nhỏ (logo mới của app, ảnh trang trí) + chữ "Tiny Ant" bằng HTML.
export default function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <Link
      to="/"
      aria-label={site.homeLabel}
      className="flex min-h-11 shrink-0 items-center gap-2 text-xl font-bold tracking-tight text-ink"
    >
      <Img src={antMark} alt="" sizes="40px" className="h-10 w-auto" priority={priority} />
      <span>{site.name}</span>
    </Link>
  )
}
