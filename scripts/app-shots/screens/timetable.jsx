import { db } from '@mock'
import { CLASSES, TEACHERS, adminAt, setupCenter, weekday } from './_center'

const ROOMS = { 'P.101': 'r1', 'P.102': 'r2', 'P.103': 'r3', 'P.201': 'r4', 'P.202': 'r5' }
// [lớp, các thứ (2 = thứ Hai … 7 = thứ Bảy, 8 = Chủ nhật), giờ bắt đầu, giờ kết thúc]
const PLAN = [
  ['c-a6', [2, 4, 6], '17:30', '19:00'],
  ['c-a8', [2, 4], '19:15', '20:45'],
  ['c-t7', [3, 5], '17:30', '19:00'],
  ['c-t9', [3, 5], '19:15', '20:45'],
  ['c-k8', [6], '19:15', '20:45'],
  ['c-k8', [7], '17:30', '19:00'],
  ['c-g4', [7], '15:00', '16:30'],
  ['c-v6', [8], '15:00', '16:30'],
  ['c-t9', [8], '17:30', '19:00'],
]

export async function setup() {
  await setupCenter()
  db.tables.profiles = [{ id: 'u-owner', role: 'admin', is_super_admin: false }]
  db.tables.school_events = []
  db.tables.rooms = Object.entries(ROOMS).map(([name, id]) => ({ id, name, capacity: 16, is_active: true }))
  let n = 0
  db.rpc.center_week_schedule = PLAN.flatMap(([cid, days, start, end]) => {
    const c = CLASSES.find((x) => x.id === cid)
    const t = TEACHERS.find((x) => x.user_id === c.teacher_id)
    return days.map((dow) => ({
      session_id: `w${n++}`, class_id: c.id, class_name: c.class_name, session_date: weekday(dow - 1),
      start_time: start + ':00', end_time: end + ':00', status: 'planned', teacher_id: t.user_id, teacher_name: t.full_name,
      room_id: ROOMS[c.room], room_name: c.room, student_count: c.n, attendance_count: weekday(dow - 1) < weekday(new Date().getDay() || 7) ? c.n - 1 : 0, can_manage: true, materials: [], title: `Buổi ${8 + (n % 5)}`,
    }))
  })
}
export default adminAt('/admin/timetable')

// Cuộn tới khung giờ buổi tối (lớp học thêm chủ yếu dạy 17:30–21:00)
export async function ready() {
  const label = [...document.querySelectorAll('*')].find((el) => el.children.length === 0 && el.textContent.trim() === '17:00')
  label?.scrollIntoView({ block: 'start' })
  window.scrollBy(0, -40)
  await new Promise((r) => setTimeout(r, 300))
}
