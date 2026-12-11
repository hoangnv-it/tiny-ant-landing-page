// Ảnh chụp màn hình app thật (dựng bằng dữ liệu giả: scripts/app-shots, tên người đều là tên giả).
// Chụp lại: node scripts/app-shots/shoot.mjs [tên]
import overview from '../assets/screenshots/app/overview.png?w=480;720;1080;1440&responsive'
import timetable from '../assets/screenshots/app/timetable.png?w=480;720;1080;1440&responsive'
import fees from '../assets/screenshots/app/fees.png?w=480;720;1080;1440&responsive'
import students from '../assets/screenshots/app/students.png?w=480;720;1080;1440&responsive'
import payroll from '../assets/screenshots/app/payroll.png?w=480;720;1080;1440&responsive'
import home from '../assets/screenshots/app/home.png?w=280;560&responsive'
import journey from '../assets/screenshots/app/journey.png?w=280;560&responsive'
import farm from '../assets/screenshots/app/farm.png?w=280;560&responsive'
import parent from '../assets/screenshots/app/parent.png?w=280;560&responsive'
import friends from '../assets/screenshots/app/friends.png?w=280;560&responsive'
import practice from '../assets/screenshots/app/practice.png?w=280;560&responsive'
import today from '../assets/screenshots/app/today.png?w=280;560&responsive'

/** Màn máy tính (khung trình duyệt) */
export const desktopShots = { overview, timetable, fees, payroll, students }
/** Màn điện thoại (khung điện thoại) */
export const phoneShots = { home, journey, farm, parent, friends, practice, today }

export type DesktopShot = keyof typeof desktopShots
export type PhoneShot = keyof typeof phoneShots
export type ShotName = DesktopShot | PhoneShot

export const isDesktopShot = (n: ShotName): n is DesktopShot => n in desktopShots
