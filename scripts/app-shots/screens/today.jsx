import { db } from '@mock'
import { CLASSES, adminAt, day, setupCenter } from './_center'

// Trang Hôm nay của giáo viên (Cô Mai dạy Tiếng Anh 6A, chủ trung tâm xem cả lớp khác)
export async function setup() {
  await setupCenter()
  const now = new Date()
  const hm = (h, m) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`
  db.tables.class_sessions = [
    { id: 'ss1', class_id: 'c-a6', title: 'Unit 7: Television', session_date: day(0), start_time: hm(17, 30), end_time: hm(19, 0), status: 'planned' },
    { id: 'ss2', class_id: 'c-a8', title: 'Unit 5: Our customs', session_date: day(0), start_time: hm(19, 15), end_time: hm(20, 45), status: 'planned' },
    { id: 'ss3', class_id: 'c-t7', title: 'Đa thức một biến', session_date: day(0), start_time: hm(17, 30), end_time: hm(19, 0), status: 'planned' },
    { id: 'ss4', class_id: 'c-a6', title: 'Unit 6: Our Tet holiday', session_date: day(-2), start_time: hm(17, 30), end_time: hm(19, 0), status: 'planned' },
    { id: 'ss5', class_id: 'c-k8', title: 'Áp suất', session_date: day(-1), start_time: hm(19, 15), end_time: hm(20, 45), status: 'planned' },
  ]
  db.tables.session_attendance = [{ session_id: 'ss4', source: 'teacher' }]
  const due = (n) => { const d = new Date(now); d.setDate(d.getDate() + n); d.setHours(23, 59, 0, 0); return d.toISOString() }
  db.tables.class_materials = [
    { id: 'cm1', class_id: 'c-a6', due_date: due(0), material: { title: 'Unit 7: Television – từ vựng' } },
    { id: 'cm2', class_id: 'c-t7', due_date: due(1), material: { title: 'Phiếu bài tập đa thức' } },
    { id: 'cm3', class_id: 'c-a8', due_date: due(-1), material: { title: 'Unit 5 – ngữ pháp' } },
  ]
  db.tables.upload_submissions = [1, 2, 3].map((i) => ({
    id: 'up' + i, graded_at: null, class_material_id: 'cm2',
    class_material: { class_id: 'c-t7', material: { title: 'Phiếu bài tập đa thức' } },
  }))
  db.tables.trial_bookings = [{ session_id: 'ss1', status: 'booked' }, { session_id: 'ss3', status: 'booked' }]
  const prog = { 'c-a6': [['cm1', 9, 14]], 'c-t7': [['cm2', 11, 17]], 'c-a8': [['cm3', 13, 15]] }
  db.rpc.class_assignment_progress = ({ p_class_id }) =>
    (prog[p_class_id] || []).map(([class_material_id, submitted_count, total_students]) => ({ class_material_id, submitted_count, total_students }))
  void CLASSES
}
export default adminAt('/admin/today')
