import { db } from '@mock'
import { setupStudent, studentAt } from './_student'

const CROPS = [
  { key: 'carrot', name: 'Cà rốt', asset: 'carrot', unlock_level: 1, seed_cost: 4, growth_seconds: 300, harvest_coins: 8, harvest_xp: 2, unlocked: true },
  { key: 'lettuce', name: 'Xà lách', asset: 'lettuce', unlock_level: 1, seed_cost: 6, growth_seconds: 900, harvest_coins: 12, harvest_xp: 3, unlocked: true },
  { key: 'tomato', name: 'Cà chua', asset: 'tomato', unlock_level: 3, seed_cost: 10, growth_seconds: 1800, harvest_coins: 20, harvest_xp: 4, unlocked: true },
]
export async function setup() {
  await setupStudent()
  const now = Date.now()
  const at = (s) => new Date(now + s * 1000).toISOString()
  const plot = (index, crop, status, readyIn, watered = false) => ({
    index, level: 1, crop, planted_at: crop ? at(-600) : null, ready_at: crop ? at(readyIn) : null, watered, status,
  })
  db.rpc.farm_open = () => ({
    allowed: true, exists: true, server_now: new Date().toISOString(), band: 'lower',
    farm: { coins: 186, xp: 140, level: 4, level_min_xp: 120, next_level_xp: 200, plots_unlocked: 6, max_plots: 12, onboarding_step: 9, onboarding_completed: true },
    inventory: { 'seed:carrot': 3, 'seed:tomato': 2, water: 4, fertilizer: 1 },
    plots: [
      plot(0, 'tomato', 'ready', -10), plot(1, 'carrot', 'ready', -5), plot(2, 'lettuce', 'growing', 420, true),
      plot(3, 'tomato', 'growing', 900, true), plot(4, 'carrot', 'growing', 120), plot(5, null, 'empty', 0),
    ],
    crops: CROPS,
    next_expansion: { step: 2, min_level: 5, cost_coins: 300, plots_after: 8 },
    water_boost_pct: 10, harvest_xp_cap: 30, harvest_xp_today: 12,
    pending_rewards: [],
  })
}
export const wait = 3500
export default studentAt('/nong-trai')
