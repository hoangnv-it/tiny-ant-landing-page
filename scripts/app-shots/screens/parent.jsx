import { createElement as h } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ParentApp from '@app/parent/ParentApp'
import { db, supabase } from '@mock'
import { authState } from '@auth'
import { setupFlags } from './_center'

const DAY = 864e5
const d = (o) => new Date(Date.now() + o * DAY)
const iso = (x) => new Date(x.getTime() + 7 * 36e5).toISOString().slice(0, 10)

export async function setup() {
  const P = { id: 'p1', email: 'me@example.com', user_metadata: { full_name: 'Mẹ Khang' } }
  authState.user = P
  authState.session = { user: P }
  authState.currentRole = 'parent'
  authState.isLoading = false
  supabase.auth.getUser = async () => ({ data: { user: P } })
  db.rpc.my_children = [{
    student_id: 'k1', full_name: 'Nguyễn Minh Khang', avatar_url: null, relation: 'me',
    orgs: [{ id: 'org-demo', name: 'Trung tâm Ánh Dương', org_type: 'center' }], homerooms: [],
  }]
  db.tables.profiles = [{ id: 'p1', password_is_temp: false, role: 'parent' }]
  db.tables.parent_notification_prefs = []
  db.tables.tutoring_enrollments = [
    { class_id: 'c-a6', tutoring_classes: { id: 'c-a6', class_name: 'Tiếng Anh 6A', subject_slug: 'english', teacher_title: 'Cô', teacher_name: 'Mai', homeroom_id: null, center_id: 'org-demo', schedule_note: 'T2, T4, T6 · 17:30', branches: { org_id: 'org-demo' } } },
    { class_id: 'c-t7', tutoring_classes: { id: 'c-t7', class_name: 'Toán 7 nâng cao', subject_slug: 'math', teacher_title: 'Thầy', teacher_name: 'Hùng', homeroom_id: null, center_id: 'org-demo', schedule_note: 'T3, T5 · 17:30', branches: { org_id: 'org-demo' } } },
  ]
  const m = (id, cls, title, type, subject, a, due) => ({ id, class_id: cls, assigned_at: d(a).toISOString(), due_date: d(due).toISOString(), is_required: true, material: { title, content_type: type, subject_slug: subject, content: {} } })
  db.tables.class_materials = [
    m('cm1', 'c-a6', 'Unit 7: Television – từ vựng', 'exercise', 'english', -1, 0.6),
    m('cm2', 'c-t7', 'Bài tập Phân số (10 câu)', 'exercise', 'math', -1, 2),
    m('cm3', 'c-a6', 'Unit 6: Our Tet holiday', 'exercise', 'english', -6, -3),
    m('cm4', 'c-t7', 'Kiểm tra 15 phút: Số nguyên', 'test', 'math', -8, -5),
  ]
  db.tables.student_assignments = []
  db.tables.assignment_nudges = []
  db.tables.class_material_submissions = [
    { class_material_id: 'cm3', status: 'submitted', score: 9, max_score: 10, answers: {}, submitted_at: d(-3).toISOString(), attempt_count: 1 },
    { class_material_id: 'cm4', status: 'submitted', score: 17, max_score: 20, points: 8.5, max_points: 10, best_points: 8.5, attempt_count: 1, answers: {}, submitted_at: d(-5).toISOString() },
  ]
  db.rpc.child_schedule = [
    { source: 'tutoring', ref_id: 'ss1', class_id: 'c-a6', day: iso(d(0)), end_day: iso(d(0)), start_time: '17:30:00', end_time: '19:00:00', title: 'Tiếng Anh 6A', subject_slug: 'english', location: 'P.101', status: 'scheduled' },
    { source: 'tutoring', ref_id: 'ss2', class_id: 'c-t7', day: iso(d(1)), end_day: iso(d(1)), start_time: '17:30:00', end_time: '19:00:00', title: 'Toán 7 nâng cao', subject_slug: 'math', location: 'P.201', status: 'scheduled' },
  ]
  db.tables.parent_praises = [{ id: 'pr1', template_key: 'tu_hao', created_at: d(-1).toISOString(), seen_at: d(-1).toISOString(), thanked_at: d(-1).toISOString() }]
  db.rpc.child_streak = [{ streak: 12, today_completed: true, freeze_used_this_week: false }]
  db.tables.daily_activity = [{ day: iso(d(0)), completed_at: new Date().toISOString() }]
  db.tables.session_attendance = [
    { status: 'present', session: { session_date: iso(d(-1)), class: { id: 'c-t7', class_name: 'Toán 7 nâng cao' } } },
    { status: 'present', session: { session_date: iso(d(-2)), class: { id: 'c-a6', class_name: 'Tiếng Anh 6A' } } },
  ]
  db.rpc.child_teachers = [
    { kind: 'class', teacher_name: 'Cô Mai', subject_slug: 'english', class_name: 'Tiếng Anh 6A', org_name: 'Trung tâm Ánh Dương' },
    { kind: 'class', teacher_name: 'Thầy Hùng', subject_slug: 'math', class_name: 'Toán 7 nâng cao', org_name: 'Trung tâm Ánh Dương' },
  ]
  db.rpc.parent_library = []
  db.rpc.parent_invoices = []
  db.rpc.my_notification_counts = []
  db.rpc.my_notifications = []
  // Ảnh này nói về theo dõi việc học: tắt thẻ Việc nhà & Heo đất
  db.rpc.my_feature_flags = null
  await setupFlags('p1', ['piggy_bank', 'viec_nha_heo_dat'])
}
export const wait = 3500
export default function Screen() {
  return h(MemoryRouter, { initialEntries: ['/parent'] }, h(Routes, null, h(Route, { path: '/parent/*', element: h(ParentApp) })))
}
