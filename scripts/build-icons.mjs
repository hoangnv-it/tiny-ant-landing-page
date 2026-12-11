// Sinh src/components/iconPaths.ts từ bộ Material Symbols Outlined (cùng bộ icon với app Tiny Ant).
// Icon vẽ bằng SVG nội tuyến, không tải font icon. Thêm icon: thêm vào NAMES rồi chạy
//   node scripts/build-icons.mjs <thư mục outlined của @material-symbols/svg-400>
// (lấy gói bằng: npm pack @material-symbols/svg-400 && tar xzf material-symbols-svg-400-*.tgz)
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const NAMES = {
  chat: 'chat', call: 'call', mail: 'mail', schedule: 'schedule', arrowUpward: 'arrow_upward',
  center: 'apartment', school: 'school', student: 'person', parent: 'family_restroom',
  checkCircle: 'check_circle', expandMore: 'keyboard_arrow_down', arrowForward: 'arrow_forward', check: 'check',
  calendar: 'calendar_month', payments: 'payments', assignment: 'assignment', menuBook: 'menu_book',
  groups: 'groups', notifications: 'notifications', quiz: 'quiz', chart: 'bar_chart', badge: 'badge',
  rocket: 'rocket_launch', smartphone: 'mobile', devices: 'devices', bolt: 'bolt', map: 'map',
  plant: 'potted_plant', trophy: 'military_tech', handshake: 'handshake', event: 'event_available',
  receipt: 'receipt_long', qr: 'qr_code_2', editNote: 'edit_note', timer: 'timer', science: 'science',
  translate: 'translate', close: 'close', star: 'star', inventory: 'inventory_2', personAdd: 'person_add',
  warning: 'warning', table: 'table_view', play: 'play_arrow', bug: 'bug_report', meetingRoom: 'meeting_room',
  accountBalance: 'account_balance', touch: 'touch_app', sell: 'sell', psychology: 'psychology',
}
const dir = process.argv[2]
if (!dir) throw new Error('Cần đường dẫn thư mục outlined')
let out = '// Sinh bằng scripts/build-icons.mjs — không sửa tay. Material Symbols Outlined, viewBox 0 -960 960 960.\nexport const iconPaths = {\n'
for (const [key, file] of Object.entries(NAMES)) {
  const svg = await readFile(path.join(dir, `${file}.svg`), 'utf8')
  const d = [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]).join('')
  out += `  ${key}: '${d}',\n`
}
out += '}\n'
await writeFile('src/components/iconPaths.ts', out)
console.log(`${Object.keys(NAMES).length} icon`)
