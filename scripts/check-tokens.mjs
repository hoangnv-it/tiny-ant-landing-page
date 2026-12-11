// So màu trong src/styles/tokens.css với hệ thống màu của app Tiny Ant (frontend/tailwind.config.js).
// Landing phải dùng đúng màu của app: lệch một mã là báo, thoát 1.
//   node scripts/check-tokens.mjs
// Cần repo app ở ../Tiny Ant (hoặc biến TINYANT_APP trỏ tới thư mục frontend).
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const APP = process.env.TINYANT_APP || path.resolve(ROOT, '../Tiny Ant/frontend')
const { default: config } = await import(pathToFileURL(path.join(APP, 'tailwind.config.js')).href)

// Màu của app, tên phẳng: info.ink -> info-ink, info.DEFAULT -> info. Bỏ màu lịch giáo viên (staff-*).
const app = {}
for (const [k, v] of Object.entries(config.theme.extend.colors)) {
  if (k.startsWith('staff-')) continue
  if (typeof v === 'string') app[k] = v.toLowerCase()
  else for (const [sub, hex] of Object.entries(v)) app[sub === 'DEFAULT' ? k : `${k}-${sub}`] = hex.toLowerCase()
}

const css = await readFile(path.join(ROOT, 'src/styles/tokens.css'), 'utf8')
const mine = Object.fromEntries([...css.matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-f]{3,8})/gi)].map((m) => [m[1], m[2].toLowerCase()]))
const ONLY_LANDING = new Set(['white', 'bezel', 'sun', 'sun-soft', 'coral', 'coral-soft', 'coral-ink'])

const errors = []
for (const [name, hex] of Object.entries(app)) {
  if (!(name in mine)) errors.push(`thiếu --color-${name} (app: ${hex})`)
  else if (mine[name] !== hex) errors.push(`--color-${name}: landing ${mine[name]}, app ${hex}`)
}
for (const name of Object.keys(mine)) {
  if (!(name in app) && !ONLY_LANDING.has(name)) errors.push(`--color-${name} không có trong app (thêm vào ONLY_LANDING nếu cố ý)`)
}
if (errors.length) {
  console.log(errors.join('\n'))
  process.exit(1)
}
console.log(`Màu khớp app (${Object.keys(app).length} màu).`)
