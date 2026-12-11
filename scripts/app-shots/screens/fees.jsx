import { db } from '@mock'
import { CLASSES, ORG, adminAt, day, name, period, setupCenter } from './_center'

export async function setup() {
  await setupCenter()
  db.tables.profiles = [{ id: 'u-owner', role: 'admin', is_super_admin: false }]
  const p = period(0)
  const kinds = [
    (i) => ({ lines: [{ class_id: 'c-a6', class_name: 'Tiếng Anh 6A', fee: 800000, amount: 800000, sessions: 12, total_sessions: 12 }], total: 800000 }),
    (i) => ({ lines: [{ class_id: 'c-t9', class_name: 'Toán 9 ôn thi vào 10', mode: 'per_session', unit_fee: 150000, sessions: 10, total_sessions: 10, amount: 1500000 }], total: 1500000 }),
    (i) => ({ lines: [{ class_id: 'c-a8', class_name: 'Tiếng Anh 8B', fee: 900000, amount: 900000, sessions: 12, total_sessions: 12 }, { kind: 'extra', id: `x${i}`, label: 'Sách Global Success 8', amount: 95000 }], total: 995000 }),
    (i) => ({ lines: [{ class_id: 'c-k8', class_name: 'KHTN 8', mode: 'package', unit_fee: 120000, sessions: 8, total_sessions: 8, amount: 960000 }], total: 960000 }),
  ]
  const st = ['paid', 'paid', 'partial', 'open', 'paid', 'paid', 'open', 'paid', 'paid', 'partial', 'paid', 'paid']
  db.tables.invoices = Array.from({ length: 12 }, (_, i) => {
    const k = kinds[i % 4](i)
    const status = st[i]
    const paid = status === 'paid' ? k.total : status === 'partial' ? Math.round(k.total / 2 / 1000) * 1000 : 0
    return {
      id: `f${i}`, org_id: ORG.id, period: p, ...k, subtotal: k.total, discount: i === 4 ? 80000 : 0, discount_note: i === 4 ? 'Anh em −10%' : null,
      carry_in: 0, paid, status, due_date: day(i === 6 ? -2 : 5), transfer_code: `TA${2400 + i}`,
      student_id: `s${i}`, student: { id: `s${i}`, full_name: name(i + 3), parent_phone: '0901234567' },
    }
  })
  db.tables.invoices[4].total -= 80000
  db.tables.payments = db.tables.invoices.filter((x) => x.paid > 0).map((x, i) => ({
    id: `p${i}`, org_id: ORG.id, invoice_id: x.id, receipt_no: 100 + i, amount: x.paid, method: i % 3 ? 'transfer' : 'cash', void_status: 'none',
    paid_at: new Date(Date.now() - i * 864e5).toISOString(), invoice: { id: x.id, period: p, student: x.student },
  }))
  db.tables.fee_plans = CLASSES.map((c) => ({ class_id: c.id, org_id: ORG.id, monthly_fee: 800000 }))
  db.tables.fee_discounts = []
  db.tables.center_settings = [{ org_id: ORG.id, default_monthly_fee: 800000, bank_account: '0123456789', bank_bin: '970436', due_day: 10 }]
}
export default adminAt('/admin/center/fees')
