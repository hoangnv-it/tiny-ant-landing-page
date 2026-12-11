import { db } from '@mock'
import { ORG, adminAt, day, name, setupCenter, students } from './_center'

// Học viên · tab Học thử: điểm thi thử xếp lớp, buổi học thử đã hẹn
export async function setup() {
  await setupCenter()
  const list = students(98)
  // 6 em quan tâm (có hẹn gọi lại), 7 em học thử
  for (let i = 0; i < 6; i++) list.push({ id: `q${i}`, org_id: ORG.id, full_name: name(200 + i * 3), status: 'interested', grade: 5 + (i % 4), parent_phone: '0912' + String(345600 + i), source: ['Facebook', 'Người quen giới thiệu', 'Đi ngang qua'][i % 3], follow_up_on: day(i % 3), created_at: day(-i) + 'T08:00:00Z' })
  const trials = []
  for (let i = 0; i < 7; i++) {
    const id = `t${i}`
    list.push({ id, org_id: ORG.id, full_name: name(300 + i * 5), status: 'trial', grade: 6 + (i % 3), parent_phone: '0987' + String(123400 + i), parent_name: 'Chị ' + ['Hoa', 'Lan', 'Thu', 'Mai', 'Hà', 'Ngọc', 'Yến'][i], school_name: ['THCS Lê Quý Đôn', 'THCS Nguyễn Du', 'THCS Trần Phú'][i % 3], source: ['Facebook', 'Người quen', 'Zalo'][i % 3], trial_at: day(1 + (i % 4)) + 'T17:30:00+07:00', created_at: day(-3 - i) + 'T08:00:00Z' })
    trials.push(id)
  }
  db.tables.center_students = list
  db.rpc.center_plan_usage = 86
  db.tables.center_settings = [{ org_id: ORG.id }]
  db.tables.teaching_materials = [{ id: 'pt1', title: 'Thi thử xếp lớp Tiếng Anh 6', subject_slug: 'english', grade: 6, duration_minutes: 30 }]
  db.tables.placement_tests = [{ org_id: ORG.id, material_id: 'pt1', bands: [], is_active: true }]
  const scores = [8.5, 6.25, 7.75, 9, 5.5, 7, 8]
  const bands = (s) => (s >= 8 ? 'Nâng cao' : s >= 6.5 ? 'Khá' : 'Cơ bản')
  db.tables.placement_invites = trials.map((id, i) => ({
    id: 'inv' + i, org_id: ORG.id, center_student_id: id, material_id: 'pt1', created_at: day(-3 - i) + 'T09:00:00Z',
    expires_at: day(10) + 'T09:00:00Z', revoked_at: null, started_at: day(-2 - i) + 'T19:00:00Z', submitted_at: i === 6 ? null : day(-2 - i) + 'T19:30:00Z',
    is_late: false, result: null, score10: i === 6 ? null : scores[i], band_label: i === 6 ? null : bands(scores[i]), teacher_comment: null, commented_at: null,
  }))
  const cls = [['c-a6', 'Tiếng Anh 6A'], ['c-a8', 'Tiếng Anh 8B'], ['c-t7', 'Toán 7 nâng cao']]
  db.tables.trial_bookings = trials.slice(0, 5).map((id, i) => ({
    id: 'tb' + i, org_id: ORG.id, center_student_id: id, class_id: cls[i % 3][0], session_id: 'ses' + i, status: 'booked',
    teacher_rating: null, teacher_feedback: null, created_at: day(-2) + 'T10:00:00Z',
    class_sessions: { session_date: day(1 + (i % 4)), start_time: '17:30:00', end_time: '19:00:00', title: null },
    tutoring_classes: { class_name: cls[i % 3][1] },
  }))
  db.tables.homerooms = []
  db.tables.tutoring_enrollments = []
}
export default adminAt('/admin/center/students?tab=trial')

// Xem dạng lưới (thẻ) cho gọn trong ảnh
export async function ready() {
  const btn = [...document.querySelectorAll('button')].find((b) => b.textContent.trim().endsWith('Lưới'))
  btn?.click()
  await new Promise((r) => setTimeout(r, 600))
}
