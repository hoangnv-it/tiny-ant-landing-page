// Học sinh giả "Minh Khang", lớp 6, học ở Trung tâm Ánh Dương. Mọi tên đều là tên giả.
import { createElement as h } from 'react'
import { MemoryRouter } from 'react-router-dom'
import MainLayoutRouter from '@app/components/MainLayoutRouter'
import { db } from '@mock'
import { authState } from '@auth'
import { setupFlags } from './_center'

export const KID = { id: 'k1', email: 'khang@example.com', user_metadata: { full_name: 'Nguyễn Minh Khang', nickname: 'Kiến thợ chăm chỉ' } }
export const ORG = { id: 'org-demo', name: 'Trung tâm Ánh Dương', org_type: 'center' }
const DAY = 864e5
export const iso = (offset, h = 23) => { const d = new Date(Date.now() + offset * DAY); d.setHours(h, 59, 0, 0); return d.toISOString() }
const vnToday = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10)

export async function setupStudent({ grade = 6 } = {}) {
  authState.user = KID
  authState.session = { user: KID }
  authState.organizations = [ORG]
  authState.currentOrganization = ORG
  authState.currentRole = 'student'
  authState.isLoading = false
  authState.loading = false
  db.tables.profiles = [{ id: KID.id, role: 'student', is_super_admin: false, nickname: 'Kiến thợ chăm chỉ', nickname_auto: true, grade }]
  db.tables.student_grades = [{ user_id: KID.id, grade }]
  const assign = (id, title, subject, days, type = 'exercise') => ({
    id, student_id: KID.id, material_id: `m${id}`, class_id: 'c-a6', source: 'teacher', assigned_at: iso(-2), due_date: iso(days), is_required: true,
    material: { title, content_type: type, subject_slug: subject, content: {} }, class: { class_name: 'Tiếng Anh 6A' },
  })
  db.tables.student_assignments = [
    assign('a1', 'Unit 7: Television – từ vựng', 'english', 0),
    assign('a2', 'Bài tập Toán: Phân số (10 câu)', 'math', 1),
    assign('a3', 'KHTN 6: Tế bào – ôn tập', 'natural_sciences', 2, 'quiz'),
    assign('d1', 'Unit 6: Our Tet holiday', 'english', -2),
  ]
  db.tables.class_material_submissions = [{ student_assignment_id: 'd1', status: 'submitted', score: 9, max_score: 10 }]
  db.tables.tutoring_enrollments = [{ class_id: 'c-a6', user_id: KID.id, status: 'active' }]
  db.tables.assignment_nudges = []
  db.tables.learning_progress = []
  db.tables.vocab_review_items = []
  db.tables.tasks = []
  db.tables.timetables = []
  db.tables.personal_events = []
  db.tables.practice_reviews = []
  db.tables.notifications = []
  db.tables.daily_activity = [{ day: vnToday(), vocab_target: 5, vocab_done: 3, wrong_target: 3, wrong_done: 2, assign_target: 1, assign_done: 0, completed_at: null }]
  db.rpc.my_streak = [{ streak: 12, today_completed: false, freeze_used_this_week: false }]
  db.rpc.my_journey_overview = { allowed: true, my_grade: grade, regions: [] }
  db.rpc.my_class_quest = null
  db.rpc.my_schedule = []
  db.rpc.my_treasure = { totals: [{ kind: 'star', qty: 46 }, { kind: 'diamond', qty: 7 }], recent: [] }
  db.rpc.my_topics = null
  db.rpc.my_system_tests = []
  db.rpc.my_classmates_leaderboard = [
    { peer_id: 'k1', is_me: true, weekly_xp: 320, nickname: 'Kiến thợ chăm chỉ', homeroom_name: '6A1' },
    { peer_id: 'p2', is_me: false, weekly_xp: 410, nickname: 'Rùa siêu tốc', homeroom_name: '6A1' },
    { peer_id: 'p3', is_me: false, weekly_xp: 280, nickname: 'Cú mèo thông thái', homeroom_name: '6A1' },
  ]
  try { localStorage.setItem('ta_nav_v2_hint', '1') } catch {}
  await setupFlags(KID.id)
}

export const studentAt = (path) =>
  function Screen() {
    return h(MemoryRouter, { initialEntries: [path] }, h(MainLayoutRouter))
  }
