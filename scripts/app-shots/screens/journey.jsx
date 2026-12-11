import { db } from '@mock'
import { setupStudent, studentAt } from './_student'

// Hành trình Tiếng Anh lớp 6: danh sách trạm lấy từ file nội dung thật (public/journey/g06)
export async function setup() {
  await setupStudent({ grade: 6 })
  const files = await Promise.all([1, 2, 3, 4, 5, 6, 7, 8].map((u) => fetch(`/journey/g06/u0${u}.json`).then((r) => r.json())))
  const rows = files.flatMap((f) => f.nodes.map((n, i) => ({
    node_key: n.key, grade: 6, unit: f.unit, unit_title: f.unit_title, unit_label: f.label || null, position: i + 1, kind: n.kind, title: n.title,
    pass_percent: f.pass_percent ?? 70, blocking: n.kind !== 'chest' && n.kind !== 'reading', content_ver: f.version,
  })))
  const passed = 13
  const nodes = rows.map((r, i) => ({ ...r, open: i < passed + 1, passed: i < passed, stars: i < passed ? (i % 4 === 2 ? 2 : 3) : 0, best_percent: i < passed ? 95 : 0, attempts: i < passed ? 1 : 0 }))
  const player = { xp: 560, level: 5, title: 'Kiến thám hiểm', level_min: 400, next_min: 700 }
  db.rpc.my_journey_overview = {
    allowed: true, my_grade: 6, player, achievements_count: 4,
    recent_achievement: { key: 'word_collector', title: 'Nhà sưu tầm từ', emoji: '📚', description: 'Qua 10 trạm Từ vựng' },
    regions: [{ grade: 6, nodes: rows.length, passed, stars: 36, units: 8, open: true }],
  }
  db.rpc.my_achievements = []
  db.rpc.my_journey = () => ({ grade: 6, allowed: true, my_grade: 6, region_open: true, unlocks: [], nodes })
}
export const wait = 4000
export default studentAt('/hanh-trinh')
