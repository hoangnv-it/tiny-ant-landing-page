import { MemoryRouter, Route, Routes } from 'react-router-dom'
import AdminLayout from '@app/admin/AdminLayout'
import { db } from '@mock'
import { onboardingHiddenKey } from '@app/lib/onboarding'
import { CLASSES, ORG, day, period, setupCenter, students } from './_center'

export async function setup() {
  await setupCenter()
  const st = students()
  db.tables.center_students = st
  const active = st.filter((s) => s.status === 'active')
  // Học phí 6 tháng: tháng này đã thu ~72%, các tháng trước gần đủ
  const inv = []
  for (let m = -5; m <= 0; m++) {
    active.slice(0, 70 + m * 3).forEach((s, i) => {
      const total = 800000 + (i % 3) * 100000
      const unpaid = m === 0 ? i % 4 === 0 : m === -1 ? i % 15 === 0 : false
      inv.push({
        id: `i${m}-${i}`, org_id: ORG.id, student_id: s.id, period: period(m), total,
        paid: unpaid ? 0 : total, status: unpaid ? 'open' : 'paid', due_date: day(m * 30 + 10),
        student: { full_name: s.full_name, parent_phone: s.parent_phone },
      })
    })
  }
  db.tables.invoices = inv
  // Thanh toán tháng trước tới cùng ngày: để có số so sánh cùng kỳ
  const prevDay = new Date(); prevDay.setMonth(prevDay.getMonth() - 1)
  db.tables.payments = [{ amount: 1600000, void_status: null, paid_at: new Date().toISOString(), invoice_id: 'x', invoice: { period: period(0) } }]
    .concat(inv.filter((x) => x.period === period(-1)).slice(0, 44).map((x, i) => ({ invoice_id: x.id, amount: x.total, void_status: null, voided_at: null, paid_at: new Date(prevDay.getTime() - i * 36e5).toISOString(), invoice: { period: period(-1) } })))
  const times = [['17:30', '19:00'], ['19:15', '20:45'], ['08:00', '09:30'], ['09:45', '11:15']]
  db.tables.class_sessions = CLASSES.slice(0, 5).map((c, i) => ({
    id: `ss${i}`, class_id: c.id, center_id: ORG.id, session_date: day(0), start_time: times[i % 4][0] + ':00',
    end_time: times[i % 4][1] + ':00', status: 'planned', class: { class_name: c.class_name, teacher_name: c.teacher_name, teacher_title: '' },
  })).concat(Array.from({ length: 40 }, (_, i) => ({
    id: `sp${i}`, class_id: CLASSES[i % 7].id, center_id: ORG.id, session_date: day(-1 - (i % 9)), start_time: '17:30:00', end_time: '19:00:00', status: 'done',
    class: { class_name: CLASSES[i % 7].class_name },
  })))
  db.tables.session_attendance = Array.from({ length: 40 }, (_, i) => ({ session_id: `sp${i}`, source: 'teacher' }))
  db.tables.makeup_credits = [{ id: 'm1', used_session_id: null, expires_on: day(12) }, { id: 'm2', used_session_id: null, expires_on: day(20) }]
  db.tables.trial_bookings = st.filter((s) => s.status === 'trial').map((s, i) => ({
    id: `tb${i}`, status: 'booked', org_id: ORG.id, center_student_id: s.id, session: { session_date: day(1 + i), start_time: '17:30:00', end_time: '19:00:00' },
  }))
  db.tables.tutoring_enrollments = CLASSES.flatMap((c) => Array.from({ length: c.n }, (_, k) => ({ class_id: c.id, user_id: `${c.id}-${k}`, status: 'active' })))
  db.tables.fee_plans = [{ class_id: 'c-a6' }]
  db.tables.center_settings = [{ org_id: ORG.id, default_monthly_fee: 800000, bank_account: '1' }]
  db.tables.class_material_submissions = [{ id: 'x', status: 'submitted' }]
  db.rpc.center_parent_reach = { total: 86, reached: 80 }
  db.rpc.center_absence_alerts = [{ student_id: 's3', full_name: st[3].full_name, absences: 3 }]
  db.rpc.center_package_balances = []
  db.rpc.center_admission_funnel = {
    days: 90, leads: 34, tested: 22, trialed: 15, enrolled: 11,
    by_source: [{ source: 'Phụ huynh giới thiệu', leads: 16, enrolled: 7 }, { source: 'Facebook', leads: 12, enrolled: 3 }, { source: 'Tờ rơi', leads: 6, enrolled: 1 }],
  }
  const now = Date.now()
  db.rpc.center_recent_activity = [
    { kind: 'payment', at: new Date(now - 6e5).toISOString(), actor: 'Cô Mai', detail: { amount: 800000, student: st[5].full_name, period: period(0) } },
    { kind: 'attendance', at: new Date(now - 36e5).toISOString(), actor: 'Thầy Hùng', detail: { class_name: 'Toán 7 nâng cao', present: 16, total: 17 } },
    { kind: 'enroll', at: new Date(now - 72e5).toISOString(), actor: 'Cô Mai', detail: { student: st[12].full_name, class_name: 'Tiếng Anh 6A' } },
  ]
  // Đã xong các bước bắt đầu: không hiện thẻ "Bắt đầu với Tiny Ant"
  try { localStorage.setItem(onboardingHiddenKey(ORG.id), '1') } catch {}
}

export default function Overview() {
  return (
    <MemoryRouter initialEntries={['/admin/center/overview']}>
      <Routes>
        <Route path="/admin/*" element={<AdminLayout />} />
      </Routes>
    </MemoryRouter>
  )
}
