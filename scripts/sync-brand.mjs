// Chép bộ nhận diện Kiến Nhỏ từ app Tiny Ant sang landing (src/assets/brand/).
// Hình gốc nằm ở app: frontend/public/ui (sinh bằng scripts/build-ui-assets.mjs của app).
//   node scripts/sync-brand.mjs           -> chép
//   node scripts/sync-brand.mjs --check   -> chỉ báo file khác app (thoát 1 nếu khác)
// Cần repo app ở ../Tiny Ant (hoặc biến TINYANT_APP trỏ tới thư mục frontend).
import { copyFile, mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const APP = process.env.TINYANT_APP || path.resolve(ROOT, '../Tiny Ant/frontend')
const SRC = path.join(APP, 'public/ui')
const OUT = path.join(ROOT, 'src/assets/brand')

// Chỉ những hình landing dùng. Thêm hình: thêm tên ở đây rồi chạy lại.
export const FILES = [
  'logo-dau.webp', 'logo-ngang.webp', 'logo-dau-don.png',
  'kien-chao.png', 'kien-chi-tay.webp', 'kien-reo.webp', 'kien-laptop.webp', 'kien-ten-lua.webp',
  'kien-y-tuong.webp', 'kien-cup.webp', 'kien-ban-do.webp', 'kien-doc.webp', 'kien-kinh-lup.webp',
  'kien-sao.webp', 'kien-suy-nghi.webp', 'kien-tim.webp', 'kien-tot-nghiep.webp', 'kien-ngon-cai.webp',
  'mon-tieng-anh.png', 'mon-khtn.png', 'mon-toan.png', 'mon-van.png',
  'kham-pha-hanh-trinh.png', 'kham-pha-nong-trai.png', 'lop-hoc-them.png', 'lop-o-truong.png',
  'canh-tham-hiem.webp', 'vat-sao.webp', 'vat-cup.webp', 'vat-ruong-vang.webp',
]

const check = process.argv.includes('--check')
await mkdir(OUT, { recursive: true })
let diff = 0
for (const f of FILES) {
  const from = path.join(SRC, f)
  const to = path.join(OUT, f)
  const a = await readFile(from)
  const b = await readFile(to).catch(() => null)
  if (b && a.equals(b)) continue
  diff++
  if (check) console.log(`khác app: ${f}`)
  else {
    await copyFile(from, to)
    console.log(`đã chép: ${f}`)
  }
}
if (check && diff) {
  console.log(`${diff} hình khác app. Chạy: node scripts/sync-brand.mjs`)
  process.exit(1)
}
console.log(check ? 'Hình thương hiệu khớp app.' : `Xong (${diff} file mới hoặc đổi).`)
