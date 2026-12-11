import { db } from '@mock'
import { setupStudent, studentAt } from './_student'

export async function setup() {
  await setupStudent()
  const today = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10)
  const F = (id, nickname, streak, friend_today, can_play = true) => ({ id, nickname, avatar: null, can_play, streak, friend_today, pact_today: false, duel_open: false })
  db.rpc.friends_hub = () => ({
    allowed: true, band: 'lower', today, me_today: true,
    friends: [F('f1', 'Rùa siêu tốc', 5, true), F('f2', 'Cú mèo thông thái', 2, false), F('f3', 'Sóc nhanh nhảu', 0, true)],
    pacts: [{ id: 'p1', day: today, incoming: true, other: 'f2', nickname: 'Cú mèo thông thái', avatar: null, plan: 'vocab', status: 'pending', me_done: false, other_done: false, claimed: false }],
    duels: [{ id: 'd1', incoming: true, other: 'f1', nickname: 'Rùa siêu tốc', avatar: null, topic: '12-thi-tieng-anh', lesson: 'present-simple', seed: 5, size: 8, status: 'waiting', expires_at: new Date(Date.now() + 5 * 36e5).toISOString(), ghost_marks: [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000] }],
    limits: { pacts_left: 3, duels_left: 5 },
    social: { allowed: true, incoming: [], outgoing: [], classmates: [], blocked: [] },
  })
  db.rpc.my_class_quest = { available: true, homeroom_name: 'Tiếng Anh 6A', members: 14, class_xp: 260, target: 400, my_xp: 40, my_min: 20, reached: false, claimed: false, week: '2026-W50' }
  db.rpc.class_battle = { available: true, week: '2026-W50', total: 3, classes: [
    { name: 'Tiếng Anh 6A', members: 14, avg_xp: 55, rank: 1, mine: true }, { name: 'Tiếng Anh 8B', members: 15, avg_xp: 48, rank: 2, mine: false },
  ] }
  db.rpc.my_privacy_state = () => ({ purposes: { peer_visibility: { granted: true, adult: null, child: true, self_ok: true, adult_blocked: false } }, peer_visibility: true, granted: true })
}
export const wait = 3500
export default studentAt('/ban-be')
