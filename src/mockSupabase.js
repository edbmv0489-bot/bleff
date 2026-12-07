// Cliente "Supabase" simulado que vive en el navegador (modo demo).
// Implementa solo lo que usa Bleff: from().select/insert/update/eq/order/single,
// channel().on().subscribe() y removeChannel(). Los datos se guardan en localStorage,
// así que varias pestañas del mismo navegador pueden jugar entre sí.

const KEY = 'bleff_demo_db_v1'
const mem = { db: null }

function emptyDb() {
  return { salas: [], jugadores: [], definiciones: [], votos: [], seq: 1 }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {}
  return mem.db || emptyDb()
}

function save(db) {
  mem.db = db
  try { localStorage.setItem(KEY, JSON.stringify(db)) } catch (e) {}
}

const clone = x => JSON.parse(JSON.stringify(x))
const handlers = new Set()

function fire(h) {
  const db = load()
  let payload = { new: null }
  if (h.table === 'salas') {
    const m = /^id=eq\.(.+)$/.exec(h.filter || '')
    const row = m ? db.salas.find(s => String(s.id) === m[1]) : null
    payload = { new: row ? clone(row) : null }
  }
  try { h.cb(payload) } catch (e) {}
}

function notify(table) {
  setTimeout(() => handlers.forEach(h => { if (h.table === table) fire(h) }), 0)
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', e => {
    if (e.key === KEY) handlers.forEach(fire)
  })
}

function from(table) {
  const q = { op: 'select', filters: [], single: false, payload: null, returning: false }

  function run() {
    const db = load()
    const rows = db[table]
    const match = r => q.filters.every(([c, v]) => String(r[c]) === String(v))

    if (q.op === 'select') {
      const out = rows.filter(match).map(clone)
      if (q.single) {
        return out.length === 1
          ? { data: out[0], error: null }
          : { data: null, error: { message: 'No rows found' } }
      }
      return { data: out, error: null }
    }

    if (q.op === 'insert') {
      const row = { ...q.payload }
      if (table === 'salas') {
        if (rows.find(s => s.id === row.id)) return { data: null, error: { code: '23505', message: 'duplicate key' } }
        Object.assign(row, { ronda: 1, palabra: '', definicion_real: '', opciones_orden: [] }, q.payload)
      } else {
        row.id = row.id !== undefined ? row.id : db.seq++
        if (table === 'jugadores' && row.score === undefined) row.score = 0
      }
      row.created_at = new Date().toISOString()
      rows.push(row)
      save(db)
      notify(table)
      return { data: q.returning ? clone(row) : null, error: null }
    }

    if (q.op === 'update') {
      rows.filter(match).forEach(r => Object.assign(r, q.payload))
      save(db)
      notify(table)
      return { data: null, error: null }
    }

    return { data: null, error: null }
  }

  const b = {
    select() { if (q.op !== 'select') q.returning = true; return b },
    insert(p) { q.op = 'insert'; q.payload = p; return b },
    update(p) { q.op = 'update'; q.payload = p; return b },
    eq(c, v) { q.filters.push([c, v]); return b },
    order() { return b },
    single() { q.single = true; return b },
    then(res, rej) { return Promise.resolve().then(run).then(res, rej) },
  }
  return b
}

export function createMockClient() {
  return {
    from,
    channel() {
      const mine = []
      const ch = {
        on(_type, cfg, cb) { mine.push({ table: cfg.table, filter: cfg.filter, cb }); return ch },
        subscribe() { mine.forEach(h => handlers.add(h)); return ch },
        __handlers: mine,
      }
      return ch
    },
    removeChannel(ch) { (ch.__handlers || []).forEach(h => handlers.delete(h)) },
  }
}
