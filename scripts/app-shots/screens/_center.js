// Trung tâm giả dùng chung cho các màn khu giáo viên. Mọi tên đều là tên giả.
import { db } from '@mock'
import { authState } from '@auth'
import { loadFlags } from '@app/lib/flagStore'

// Cờ đang bật cho mọi người trên production (11/12/2026)
export const FLAGS_ON = ['piggy_bank', 'practice_parts', 'trial_banner', 'center_menu_hiding', 'bug_report', 'bug_report_center', 'back_guard', 'kien_nho_moi', 'tro_choi_thu_thach', 'viec_nha_heo_dat', 'biet_danh_tu_dong', 'ban_be_hoc_cung', 'ban_be_lop_hoc_them', 'hoc_sinh_tu_bat_ban_be']
export async function setupFlags(userId, off = []) {
  db.rpc.my_feature_flags = { general: Object.fromEntries(FLAGS_ON.map((k) => [k, !off.includes(k)])), orgs: {} }
  await loadFlags(userId)
}

export const ORG = { id: 'org-demo', name: 'Trung tâm Ánh Dương', org_type: 'center' }
export const OWNER = { id: 'u-owner', email: 'demo@example.com', user_metadata: { full_name: 'Cô Mai' } }

const pad = (n) => String(n).padStart(2, '0')
export const day = (offset = 0) => {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
export const period = (offset = 0) => {
  const d = new Date()
  d.setDate(1)
  d.setMonth(d.getMonth() + offset)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`
}

export const TEACHERS = [
  { user_id: 'u-owner', full_name: 'Cô Mai', email: 'mai@example.com', role: 'owner' },
  { user_id: 't-hung', full_name: 'Thầy Hùng', email: 'hung@example.com', role: 'teacher' },
  { user_id: 't-lan', full_name: 'Cô Lan', email: 'lan@example.com', role: 'teacher' },
  { user_id: 't-phong', full_name: 'Thầy Phong', email: 'phong@example.com', role: 'teacher' },
  { user_id: 't-ngoc', full_name: 'Cô Ngọc', email: 'ngoc@example.com', role: 'assistant' },
]

export const CLASSES = [
  ['c-a6', 'Tiếng Anh 6A', 'Tiếng Anh', 'Cô Mai', 'u-owner', 'P.101', 16, 14],
  ['c-a8', 'Tiếng Anh 8B', 'Tiếng Anh', 'Cô Lan', 't-lan', 'P.102', 16, 15],
  ['c-t7', 'Toán 7 nâng cao', 'Toán', 'Thầy Hùng', 't-hung', 'P.201', 18, 17],
  ['c-t9', 'Toán 9 ôn thi vào 10', 'Toán', 'Thầy Hùng', 't-hung', 'P.201', 20, 19],
  ['c-k8', 'KHTN 8', 'Khoa học tự nhiên', 'Thầy Phong', 't-phong', 'P.202', 15, 11],
  ['c-v6', 'Ngữ văn 6', 'Ngữ văn', 'Cô Ngọc', 't-ngoc', 'P.103', 15, 12],
  ['c-g4', 'Tiếng Anh giao tiếp lớp 4', 'Tiếng Anh', 'Cô Lan', 't-lan', 'P.102', 12, 10],
].map(([id, class_name, subject, teacher_name, teacher_id, room, max_students, n], i) => ({
  id, class_name, subject, teacher_name, teacher_id, room, max_students, n,
  teacher_title: '', is_active: true, status: 'active', branch_id: 'b1', org_id: ORG.id,
  branches: { org_id: ORG.id }, created_at: `2026-0${(i % 8) + 1}-01T00:00:00Z`, color_index: i,
}))

const FIRST = ['An', 'Bình', 'Châu', 'Dũng', 'Giang', 'Hà', 'Huy', 'Khang', 'Khánh', 'Linh', 'Long', 'Minh', 'Nam', 'Ngân', 'Nhi', 'Phúc', 'Quân', 'Quỳnh', 'Sơn', 'Tâm', 'Thảo', 'Trang', 'Trí', 'Tú', 'Uyên', 'Vy', 'Yến', 'Bảo', 'Đạt', 'Hân']
const LAST = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đặng', 'Bùi', 'Đỗ', 'Ngô']
export const name = (i) => `${LAST[i % LAST.length]} ${['Gia', 'Minh', 'Thu', 'Ngọc', 'Đức', 'Anh'][i % 6]} ${FIRST[(i * 7) % FIRST.length]}`

export function students(count = 98) {
  const out = []
  for (let i = 0; i < count; i++) {
    const monthsAgo = i % 7
    const status = i < 86 ? 'active' : i < 90 ? 'trial' : i < 94 ? 'paused' : 'left'
    out.push({
      id: `s${i}`, org_id: ORG.id, full_name: name(i), status,
      joined_at: day(-monthsAgo * 30 - (i % 20)), created_at: day(-monthsAgo * 30 - (i % 20)) + 'T08:00:00Z',
      trial_at: status === 'trial' ? day(1 + (i % 4)) + 'T17:30:00+07:00' : null,
      paused_at: status === 'paused' ? day(-10) : null, left_at: status === 'left' ? day(-(i % 50)) : null,
      parent_phone: '09' + String(10000000 + i * 7919).slice(0, 8), grade: 4 + (i % 6),
    })
  }
  return out
}

export async function setupCenter() {
  authState.user = OWNER
  authState.currentOrganization = ORG
  authState.organizations = [ORG]
  authState.currentRole = 'owner'
  authState.isLoading = false
  authState.loading = false
  authState.session = { user: OWNER }
  authState.profile = { id: OWNER.id, full_name: 'Cô Mai', role: 'teacher' }
  db.tables.profiles = [{ id: OWNER.id, role: 'teacher', is_super_admin: false, full_name: 'Cô Mai' }]
  db.tables.tutoring_classes = CLASSES
  db.tables.branches = [{ id: 'b1', org_id: ORG.id, name: 'Cơ sở chính' }]
  db.tables.class_teachers = CLASSES.map((c) => ({ class_id: c.id, user_id: c.teacher_id }))
  db.rpc.list_center_teachers = TEACHERS
  db.tables.feature_flags = []
  db.tables.notifications = []
  await setupFlags(OWNER.id)
}

// Khung khu giáo viên (menu trái + trang) ở một đường dẫn
import { createElement as h } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminLayout from '@app/admin/AdminLayout'
export const adminAt = (path) =>
  function Screen() {
    return h(MemoryRouter, { initialEntries: [path] }, h(Routes, null, h(Route, { path: '/admin/*', element: h(AdminLayout) })))
  }

/** Ngày (yyyy-mm-dd) của thứ `dow` (1 = thứ Hai … 7 = Chủ nhật) trong tuần này */
export const weekday = (dow) => {
  const d = new Date()
  const cur = d.getDay() || 7
  return day(dow - cur)
}
