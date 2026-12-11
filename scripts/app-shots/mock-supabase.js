// Supabase giả cho phòng chụp: trả dữ liệu trong db.tables, có lọc theo điều kiện thật
// (eq, neq, in, gte, lte, gt, lt, is, not, or bỏ qua), order, limit. Không ghi gì ra ngoài.
export const db = (globalThis.__mockDb = globalThis.__mockDb || { tables: {}, rpc: {}, calls: [] })
const get = (row, key) => key.split('.').reduce((v, k) => (Array.isArray(v) ? v[0]?.[k] : v?.[k]), row)
function chain(table) {
  const st = { op: 'select', f: [], order: null, limit: null, single: false }
  const run = () => {
    if (st.op !== 'select') return { data: null, error: null }
    let rows = (db.tables[table] ?? []).filter((r) => st.f.every((fn) => fn(r)))
    if (st.order) {
      const [k, asc] = st.order
      rows = [...rows].sort((a, b) => (get(a, k) > get(b, k) ? 1 : get(a, k) < get(b, k) ? -1 : 0) * (asc ? 1 : -1))
    }
    if (st.limit != null) rows = rows.slice(0, st.limit)
    return { data: st.single ? (rows[0] ?? null) : rows, error: null, count: rows.length }
  }
  const q = { then: (res, rej) => Promise.resolve(run()).then(res, rej) }
  const add = (fn) => { st.f.push(fn); return q }
  q.select = () => q
  q.eq = (k, v) => add((r) => get(r, k) === undefined || get(r, k) == v)
  q.neq = (k, v) => add((r) => get(r, k) != v)
  q.in = (k, vs) => add((r) => get(r, k) === undefined || vs.includes(get(r, k)))
  q.gte = (k, v) => add((r) => get(r, k) === undefined || get(r, k) >= v)
  q.lte = (k, v) => add((r) => get(r, k) === undefined || get(r, k) <= v)
  q.gt = (k, v) => add((r) => get(r, k) === undefined || get(r, k) > v)
  q.lt = (k, v) => add((r) => get(r, k) === undefined || get(r, k) < v)
  q.is = (k, v) => add((r) => (get(r, k) ?? null) === v)
  for (const m of ['not', 'or', 'filter', 'match', 'ilike', 'like', 'contains', 'overlaps', 'range', 'textSearch', 'returns', 'abortSignal'])
    q[m] = () => q
  q.order = (k, o) => { if (!st.order) st.order = [k, o?.ascending !== false]; return q }
  q.limit = (n) => { st.limit = n; return q }
  q.maybeSingle = () => { st.single = true; return Promise.resolve(run()) }
  q.single = q.maybeSingle
  for (const op of ['insert', 'update', 'upsert', 'delete']) q[op] = () => { st.op = op; return q }
  return q
}
export const supabase = {
  from: (t) => chain(t),
  rpc: (name, args) => {
    const v = db.rpc[name]
    return Promise.resolve({ data: typeof v === 'function' ? v(args) : (v ?? null), error: null })
  },
  auth: {
    getSession: async () => ({ data: { session: globalThis.__mockAuth?.user ? { user: globalThis.__mockAuth.user } : null } }),
    getUser: async () => ({ data: { user: globalThis.__mockAuth?.user ?? null } }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
  },
  channel: () => ({ on() { return this }, subscribe() { return this } }),
  removeChannel() {},
  storage: { from: () => ({ getPublicUrl: () => ({ data: { publicUrl: '' } }), createSignedUrl: async () => ({ data: { signedUrl: '' } }) }) },
  functions: { invoke: async () => ({ data: null, error: null }) },
}
export default supabase
