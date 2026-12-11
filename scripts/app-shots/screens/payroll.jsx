import { db } from '@mock'
import { TEACHERS, adminAt, day, setupCenter } from './_center'

const D = (t, cls, list, rate, part = 'teach') =>
  list.map((off, i) => ({ session_id: `${t}-${cls}-${i}`, date: day(-off), title: `Buổi ${12 - i}`, class_name: cls, part, rate }))

export async function setup() {
  await setupCenter()
  db.tables.profiles = [{ id: 'u-owner', role: 'admin', is_super_admin: false }]
  const rows = [
    ['t-hung', [...D('h', 'Toán 7 nâng cao', [2, 4, 9, 11, 16, 18], 250000), ...D('h', 'Toán 9 ôn thi vào 10', [1, 3, 5, 8, 10, 12, 15, 17], 300000)], 200000, 'Thưởng lớp đông'],
    ['t-lan', [...D('l', 'Tiếng Anh 8B', [1, 3, 6, 8, 10, 13, 15], 250000), ...D('l', 'Tiếng Anh giao tiếp lớp 4', [0, 7, 14], 200000)], 0, null],
    ['t-phong', D('p', 'KHTN 8', [1, 4, 8, 11, 15, 18], 250000), 0, null],
    ['t-ngoc', [...D('n', 'Ngữ văn 6', [2, 5, 9, 12, 16], 220000), ...D('n', 'Tiếng Anh 6A', [1, 3, 8, 10], 100000, 'assist')], -50000, 'Nghỉ không báo 1 buổi'],
  ].map(([uid, details, adj, reason]) => {
    const t = TEACHERS.find((x) => x.user_id === uid)
    const session_amount = details.reduce((s, d) => s + d.rate, 0)
    return {
      user_id: uid, full_name: t.full_name, sessions: details.length, session_amount, adjustments: adj, total: session_amount + adj,
      missing_rate: false, locked: false, details, adjustment_rows: adj ? [{ id: `a-${uid}`, amount: adj, reason }] : [],
    }
  })
  db.rpc.center_payroll = rows
  db.tables.teacher_pay_rates = TEACHERS.map((t, i) => ({ id: `r${i}`, user_id: t.user_id, class_id: null, per_session: 250000 }))
}
export default adminAt('/admin/payroll')
