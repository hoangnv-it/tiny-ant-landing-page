// Chụp ảnh màn hình app Tiny Ant cho landing, từ mã nguồn app + dữ liệu giả (screens/*.jsx).
// Cần repo app ở ../Tiny Ant (hoặc biến TINYANT_APP trỏ tới thư mục frontend) đã npm install.
//   node scripts/app-shots/shoot.mjs            -> chụp mọi màn
//   node scripts/app-shots/shoot.mjs overview   -> chỉ màn có tên chứa "overview"
// Ảnh ra src/assets/screenshots/app/<tên>.png. Tên người, trung tâm đều là tên giả.
import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'
import { mkdir } from 'fs/promises'
import { chromium } from 'playwright'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(HERE, '../..')
const APP = process.env.TINYANT_APP || path.resolve(ROOT, '../Tiny Ant/frontend')
const OUT = path.join(ROOT, 'src/assets/screenshots/app')
const { createServer } = createRequire(path.join(APP, 'package.json'))('vite')

// [tên, rộng, cao] — máy tính 1280×800, điện thoại 390×844; chụp 2x cho nét
const SCREENS = [
  ['overview', 1280, 800],
  ['timetable', 1280, 800],
  ['fees', 1280, 800],
  ['payroll', 1280, 800],
  ['students', 1280, 800],
  ['home', 390, 844],
  ['journey', 390, 844],
  ['farm', 390, 844],
  ['parent', 390, 844],
  ['friends', 390, 844],
  ['practice', 390, 844],
  ['today', 390, 844],
]
const filter = process.argv[2] || ''

process.chdir(APP) // tailwind.config.js của app quét ./src theo thư mục đang chạy
const server = await createServer({ configFile: path.join(HERE, 'vite.config.mjs'), logLevel: 'error' })
await server.listen()
const base = 'http://localhost:5199/'
await mkdir(OUT, { recursive: true })
const browser = await chromium.launch()
let failed = 0
try {
  for (const [name, width, height] of SCREENS.filter(([n]) => n.includes(filter))) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.goto(`${base}?screen=${name}`)
    try {
      await page.waitForFunction(() => window.__ready === true, null, { timeout: 60000 })
    } catch {
      failed++
      console.log(`✗ ${name}: không dựng được\n    ` + errors.slice(0, 8).join('\n    '))
      await page.close()
      continue
    }
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: path.join(OUT, `${name}.png`) })
    console.log(`✓ ${name}${errors.length ? `  (${errors.length} lỗi console)\n    ` + errors.slice(0, 6).join('\n    ') : ''}`)
    await page.close()
  }
} catch (e) {
  failed++
  console.error(e)
} finally {
  await browser.close()
  await server.close()
}
process.exit(failed ? 1 : 0)
