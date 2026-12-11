import { iconPaths } from './iconPaths'

// Icon Material Symbols Outlined (cùng bộ với app), SVG nội tuyến. Luôn là trang trí: aria-hidden.
export type IconName = keyof typeof iconPaths

export default function Icon({ name, className = 'size-6' }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 -960 960 960" className={className} fill="currentColor" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  )
}
