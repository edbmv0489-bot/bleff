import React, { useState, useEffect, useCallback, useRef } from 'react'
import { supabase } from './supabase'

// ── CONSTANTS ────────────────────────────────────────────
const WORD_BANK = [
  { word: 'Abstruso', def: 'Que es de difícil comprensión o muy oscuro para ser entendido' },
  { word: 'Nugatorio', def: 'Que no tiene valor ni eficacia; inútil o sin efecto' },
  { word: 'Lucubrar', def: 'Trabajar o estudiar algo con mucho esfuerzo y dedicación, especialmente de noche' },
  { word: 'Orate', def: 'Persona que ha perdido la razón; demente o loco' },
  { word: 'Veleidad', def: 'Voluntad o deseo inconstante que cambia con facilidad y sin motivo firme' },
  { word: 'Hirsuto', def: 'Que tiene el pelo áspero y rígido muy abundante' },
  { word: 'Furibundo', def: 'Que está poseído de furia o la manifiesta con gran violencia' },
  { word: 'Epígono', def: 'Seguidor o imitador de alguien notable en algún campo' },
  { word: 'Lacónico', def: 'Breve y conciso en el modo de hablar o escribir' },
  { word: 'Bilioso', def: 'De carácter irritable o malhumorado' },
  { word: 'Valetudinario', def: 'Persona de salud habitualmente delicada o enfermiza' },
  { word: 'Feble', def: 'Débil, flojo, que carece de solidez o resistencia' },
  { word: 'Ignavo', def: 'Flojo, perezoso, cobarde y sin ánimo para nada' },
  { word: 'Mancebo', def: 'Hombre joven; también empleado de farmacia' },
  { word: 'Escatimar', def: 'Dar algo con mucha mezquindad, limitando la cantidad' },
  { word: 'Caterva', def: 'Multitud de personas o cosas consideradas sin orden ni importancia' },
  { word: 'Proceloso', def: 'Tormentoso, borrascoso; dicho del mar o del tiempo' },
  { word: 'Rupestre', def: 'Relativo a las rocas; se dice especialmente del arte prehistórico' },
  { word: 'Cismático', def: 'Que causa o promueve cisma; que se aparta de la unidad de un grupo' },
  { word: 'Lóbrego', def: 'Oscuro, tenebroso, triste y melancólico' },
  { word: 'Magnánimo', def: 'Que tiene grandeza de ánimo y es generoso con los demás' },
  { word: 'Pérfido', def: 'Que falta a la fe o traiciona la confianza de alguien' },
  { word: 'Acerbo', def: 'Áspero al gusto; también cruel o despiadado' },
  { word: 'Bisoño', def: 'Nuevo e inexperto en cualquier arte u oficio' },
  { word: 'Cáustico', def: 'Que quema o destruye; también mordaz e hiriente en el trato' },
  { word: 'Diatribe', def: 'Discurso o escrito violento e injurioso contra alguien o algo' },
  { word: 'Efímero', def: 'Que dura un día; pasajero, de corta duración' },
  { word: 'Fútil', def: 'De poca importancia o valor; frívolo y sin sustancia' },
  { word: 'Gregario', def: 'Que sigue siempre las ideas o iniciativas ajenas sin criterio propio' },
  { word: 'Huraño', def: 'Que huye y se esconde de las gentes; poco sociable' },
  { word: 'Insigne', def: 'Célebre, famoso; notable, señalado' },
  { word: 'Jactancioso', def: 'Que alardea o presume excesivamente de sus propias cualidades' },
  { word: 'Lacerante', def: 'Que produce un dolor intenso, físico o moral' },
  { word: 'Mendaz', def: 'Mentiroso, que falta a la verdad con frecuencia' },
  { word: 'Nefasto', def: 'Que es muy malo o que trae desgracias' },
  { word: 'Obtuso', def: 'Que tiene poca agudeza mental; torpe para comprender' },
  { word: 'Parsimonia', def: 'Lentitud y sosiego en el modo de actuar; moderación en gastos' },
  { word: 'Quimérico', def: 'Fabuloso, imaginario; que pertenece a la quimera o fantasía' },
  { word: 'Rencilla', def: 'Riña o pendencia de poca importancia que deja algún rencor' },
  { word: 'Solapado', def: 'Que actúa con disimulo u oculta sus verdaderas intenciones' },
  { word: 'Taimado', def: 'Astuto, bellaco; que actúa con disimulo y malicia' },
  { word: 'Ubicuo', def: 'Que está o puede estar en todas partes al mismo tiempo' },
  { word: 'Vahído', def: 'Desvanecimiento breve con pérdida del sentido' },
  { word: 'Xerófilo', def: 'Dicho de una planta o animal que se adapta a vivir en medios secos' },
  { word: 'Yermo', def: 'Despoblado, inhabitado; terreno sin cultivo' },
  { word: 'Zalamero', def: 'Que muestra cariño excesivo o exagerado para conseguir algo' },
  { word: 'Aciago', def: 'Infausto, de mal agüero; desgraciado o infeliz' },
  { word: 'Bélico', def: 'Perteneciente o relativo a la guerra' },
  { word: 'Cónclave', def: 'Junta o reunión de personas para tratar algún asunto' },
  { word: 'Díscolo', def: 'Que es difícil de manejar; que no obedece ni sigue el orden' },
  { word: 'Efigie', def: 'Imagen, representación o figura de una persona' },
  { word: 'Farsante', def: 'Que finge o aparenta lo que no es; hipócrita o embustero' },
  { word: 'Gentilicio', def: 'Que denota origen, patria o nación de las personas' },
  { word: 'Holgazán', def: 'Que no quiere trabajar ni ocuparse en nada útil' },
  { word: 'Impávido', def: 'Que no siente o no muestra miedo; sereno ante el peligro' },
  { word: 'Juerga', def: 'Diversión bulliciosa de un grupo de personas' },
  { word: 'Lánguido', def: 'Falto de fuerza o energía; débil, sin vigor' },
  { word: 'Marrullero', def: 'Que usa artimañas o trampas para conseguir lo que quiere' },
  { word: 'Nimio', def: 'Sin importancia, insignificante; también excesivo o exagerado' },
  { word: 'Oprobio', def: 'Ignominia, afrenta; deshonra pública' },
  { word: 'Pueril', def: 'Propio de niños; trivial e infantil en un adulto' },
  { word: 'Quejumbroso', def: 'Que se queja mucho y frecuentemente sin causa grave' },
  { word: 'Rampante', def: 'Que avanza o se extiende de modo agresivo; también en heráldica' },
  { word: 'Sagaz', def: 'Astuto y prudente; que prevé y anticipa las cosas' },
  { word: 'Tácito', def: 'Callado, silencioso; que no se expresa pero se entiende' },
  { word: 'Ufano', def: 'Satisfecho y envanecido de sí mismo; también vigoroso y lozano' },
  { word: 'Vehemente', def: 'Que tiene mucha fuerza o intensidad; apasionado e impetuoso' },
  { word: 'Zaherir', def: 'Mortificar a alguien reprochándole algo con dureza' },
  { word: 'Aleve', def: 'Que actúa con traición o alevosía' },
  { word: 'Baladí', def: 'Sin importancia ni valor; trivial' },
  { word: 'Capcioso', def: 'Que intenta engañar o confundir con habilidad' },
  { word: 'Desdén', def: 'Indiferencia y desprecio hacia algo o alguien' },
  { word: 'Estrambótico', def: 'Extravagante, irregular y sin orden' },
]

const COLORS = [
  ['#eeedfe', '#3c3489'], ['#e6f1fb', '#0c447c'], ['#eaf3de', '#085041'],
  ['#faeeda', '#633806'], ['#faece7', '#712b13'], ['#e8f4f8', '#0a4a5e'],
]

function genCode() {
  return Math.random().toString(36).substring(2, 6).toUpperCase()
}

function av(name, idx) {
  const [bg, fg] = COLORS[idx % COLORS.length]
  return (
    <div style={{
      width: 32, height: 32, borderRadius: '50%', background: bg, color: fg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 12, fontWeight: 600, flexShrink: 0
    }}>
      {name[0].toUpperCase()}
    </div>
  )
}

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5) }

const SESSION_KEY = 'bleff_session'

// Puntos de la ronda calculados a partir de los votos: así todos los jugadores
// ven lo mismo, no solo el Lanzador que revela los resultados.
function computeRoundPts(sala, votos, jugadores) {
  const pts = {}
  jugadores.forEach(j => { pts[j.nombre] = 0 })
  if (!sala) return pts
  const opts = sala.opciones_orden || []
  const porVotante = {}
  votos.filter(v => v.ronda === sala.ronda).forEach(v => { porVotante[v.votante] = v })
  const votosJugadores = Object.values(porVotante).filter(v => v.votante !== sala.lanzador)

  let aciertos = 0
  votosJugadores.forEach(v => {
    if (String(v.definicion_id) === '__real__') {
      pts[v.votante] = (pts[v.votante] || 0) + 3
      aciertos++
    }
  })
  opts.forEach(opt => {
    if (opt.tipo !== 'inventada' || opt.autor === sala.lanzador) return
    const n = votosJugadores.filter(v => String(v.definicion_id) === String(opt.id)).length
    if (n > 0) pts[opt.autor] = (pts[opt.autor] || 0) + n
  })
  if (aciertos > 0 && aciertos < votosJugadores.length) {
    pts[sala.lanzador] = (pts[sala.lanzador] || 0) + 3
  }
  return pts
}

// ── STYLES ───────────────────────────────────────────────
const s = {
  screen: { padding: '1.5rem 1rem 4rem', animation: 'fadeIn 0.18s ease' },
  label: { fontSize: 11, fontWeight: 500, color: '#6b6b6b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 5 },
  input: { width: '100%', padding: '11px 13px', fontSize: 14, fontFamily: 'Inter, sans-serif', border: '1px solid #e0e0e0', borderRadius: 10, background: '#fff', color: '#1a1a1a', outline: 'none', marginBottom: 8 },
  textarea: { width: '100%', padding: '11px 13px', fontSize: 14, fontFamily: 'Inter, sans-serif', border: '1px solid #e0e0e0', borderRadius: 10, background: '#fff', color: '#1a1a1a', outline: 'none', resize: 'vertical', minHeight: 72, lineHeight: 1.5, marginBottom: 8 },
  btn: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '11px 18px', fontSize: 14, fontFamily: 'Inter, sans-serif', fontWeight: 500, border: '1px solid #e0e0e0', borderRadius: 10, background: '#fff', color: '#1a1a1a', cursor: 'pointer', width: '100%', marginBottom: 8 },
  btnPrimary: { background: '#1a1a1a', color: '#fff', borderColor: '#1a1a1a' },
  btnGhost: { color: '#6b6b6b' },
  card: { background: '#fff', border: '1px solid #ebebeb', borderRadius: 10, padding: '12px 14px', marginBottom: 10 },
  sep: { height: 1, background: '#ebebeb', margin: '1rem 0' },
  notifInfo: { padding: '10px 13px', borderRadius: 10, fontSize: 13, marginBottom: 12, borderLeft: '3px solid #185fa5', background: '#e6f1fb', color: '#0c447c', lineHeight: 1.5 },
  notifSuccess: { padding: '10px 13px', borderRadius: 10, fontSize: 13, marginBottom: 12, borderLeft: '3px solid #27500a', background: '#eaf3de', color: '#27500a', lineHeight: 1.5 },
  notifWarn: { padding: '10px 13px', borderRadius: 10, fontSize: 13, marginBottom: 12, borderLeft: '3px solid #854f0b', background: '#faeeda', color: '#633806', lineHeight: 1.5 },
  wordBox: { fontSize: 26, fontWeight: 600, textAlign: 'center', padding: '18px', background: '#f5f5f5', borderRadius: 10, marginBottom: 14, letterSpacing: '0.01em' },
  progress: { height: 3, background: '#ebebeb', borderRadius: 2, marginBottom: 14, overflow: 'hidden' },
  row: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 },
}

// ── COMPONENTS ───────────────────────────────────────────

function Badge({ type, children }) {
  const styles = {
    green: { background: '#eaf3de', color: '#27500a' },
    blue: { background: '#e6f1fb', color: '#0c447c' },
    amber: { background: '#faeeda', color: '#633806' },
    purple: { background: '#eeedfe', color: '#3c3489' },
  }
  return (
    <span style={{ fontSize: 11, fontWeight: 500, padding: '2px 9px', borderRadius: 20, display: 'inline-block', ...styles[type] }}>
      {children}
    </span>
  )
}

function Tag({ children, own }) {
  return (
    <span style={{
      fontSize: 11, padding: '2px 8px', borderRadius: 5, display: 'inline-block',
      background: own ? '#faeeda' : '#f5f5f5',
      color: own ? '#633806' : '#6b6b6b',
      border: own ? '1px solid #ef9f27' : '1px solid #ebebeb'
    }}>
      {children}
    </span>
  )
}

function PhaseBadge({ color, children }) {
  const colors = {
    purple: { background: '#eeedfe', color: '#3c3489' },
    blue: { background: '#e6f1fb', color: '#0c447c' },
    amber: { background: '#faeeda', color: '#633806' },
    green: { background: '#eaf3de', color: '#27500a' },
  }
  return (
    <div style={{ fontSize: 11, fontWeight: 500, padding: '3px 10px', borderRadius: 20, display: 'inline-block', marginBottom: 12, ...colors[color] }}>
      {children}
    </div>
  )
}

function Btn({ onClick, primary, ghost, disabled, children, style = {} }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...s.btn,
        ...(primary ? s.btnPrimary : {}),
        ...(ghost ? s.btnGhost : {}),
        opacity: disabled ? 0.35 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        ...style
      }}
    >
      {children}
    </button>
  )
}

function ScoreRow({ player, idx, earned, medal }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: medal === '🥇' ? '#faeeda' : '#f5f5f5', borderRadius: 8, marginBottom: 6 }}>
      <span style={{ fontSize: 16, minWidth: 24 }}>{medal || ''}</span>
      {av(player.nombre, idx)}
      <span style={{ flex: 1, fontSize: 13 }}>{player.nombre}</span>
      {earned > 0 && <Badge type="green">+{earned}</Badge>}
      <span style={{ fontSize: 15, fontWeight: 600 }}>{player.score}</span>
    </div>
  )
}

// ── MAIN APP ─────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState('home') // home | join | lobby | game | nextround | final
  const [myName, setMyName] = useState('')
  const [salaId, setSalaId] = useState('')
  const [joinCode, setJoinCode] = useState(() => {
    try {
      const c = new URLSearchParams(window.location.search).get('sala')
      return c ? c.trim().toUpperCase().slice(0, 6) : ''
    } catch { return '' }
  })
  const [sala, setSala] = useState(null)
  const [jugadores, setJugadores] = useState([])
  const [definiciones, setDefiniciones] = useState([])
  const [votos, setVotos] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [myDef, setMyDef] = useState('')
  const [selectedDef, setSelectedDef] = useState(null)
  const [voted, setVoted] = useState(false)
  const [defSent, setDefSent] = useState(false)
  const [wordInput, setWordInput] = useState('')
  const [defInput, setDefInput] = useState('')
  const [lanzDef, setLanzDef] = useState('')
  const [nextLanz, setNextLanz] = useState(null)
  const [copied, setCopied] = useState(false)
  const [, setBankTick] = useState(0)
  const [revealing, setRevealing] = useState(false)
  const [restoring, setRestoring] = useState(() => {
    try { return !!sessionStorage.getItem(SESSION_KEY) } catch { return false }
  })
  const [shuffledOpts, setShuffledOpts] = useState([])
  const bankRef = useRef(shuffle(WORD_BANK).slice(0, 6))
  const bankRoundRef = useRef(0)

  const isLanzador = sala && jugadores.length > 0 && sala.lanzador === myName

  // ── REALTIME ────────────────────────────────────────────
  useEffect(() => {
    if (!salaId) return

    const salaSub = supabase.channel(`sala-${salaId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'salas', filter: `id=eq.${salaId}` },
        payload => { if (payload.new) setSala(payload.new) })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'jugadores', filter: `sala_id=eq.${salaId}` },
        () => fetchJugadores())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'definiciones', filter: `sala_id=eq.${salaId}` },
        () => fetchDefiniciones())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'votos', filter: `sala_id=eq.${salaId}` },
        () => fetchVotos())
      .subscribe()

    // Polling fallback every 3s to catch missed realtime events
    const poll = setInterval(() => {
      fetchJugadores()
      fetchVotos()
      fetchDefiniciones()
      supabase.from('salas').select('*').eq('id', salaId).single()
        .then(({ data }) => { if (data) setSala(data) })
    }, 3000)

    return () => {
      supabase.removeChannel(salaSub)
      clearInterval(poll)
    }
  }, [salaId])

  const fetchJugadores = useCallback(async () => {
    const { data } = await supabase.from('jugadores').select('*').eq('sala_id', salaId).order('created_at')
    if (data) setJugadores(data)
  }, [salaId])

  const fetchDefiniciones = useCallback(async () => {
    const { data } = await supabase.from('definiciones').select('*').eq('sala_id', salaId)
    if (data) setDefiniciones(data)
  }, [salaId])

  const fetchVotos = useCallback(async () => {
    const { data } = await supabase.from('votos').select('*').eq('sala_id', salaId)
    if (data) setVotos(data)
  }, [salaId])

  useEffect(() => {
    if (salaId) {
      fetchJugadores()
      fetchDefiniciones()
      fetchVotos()
    }
  }, [salaId, fetchJugadores, fetchDefiniciones, fetchVotos])

  // Sync shuffled options from Supabase (single source of truth).
  // Se compara por contenido (ids), no por referencia: el polling cada 3 s trae
  // un array nuevo cada vez y antes eso reiniciaba los campos del formulario.
  const opcionesKey = (sala?.opciones_orden || []).map(o => o.id).join('|')
  useEffect(() => {
    if ((sala?.fase === 'vote' || sala?.fase === 'results') && sala.opciones_orden && sala.opciones_orden.length > 0) {
      setShuffledOpts(sala.opciones_orden)
    }
  }, [sala?.fase, sala?.ronda, opcionesKey])

  // Reiniciar el estado local SOLO cuando empieza una ronda nueva (fase o ronda cambian),
  // nunca por el refresco periódico de la sala.
  useEffect(() => {
    if (sala?.fase === 'launch') {
      setShuffledOpts([])
      setSelectedDef(null)
      setVoted(false)
      setDefSent(false)
      setMyDef('')
      setWordInput('')
      setDefInput('')
      setLanzDef('')
    }
  }, [sala?.fase, sala?.ronda])

  // Limpiar mensajes de error al cambiar de pantalla o de fase
  useEffect(() => { setError('') }, [view, sala?.fase])

  // Guardar la sesión en esta pestaña para sobrevivir a una recarga
  useEffect(() => {
    if (!salaId || !myName) return
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ code: salaId, name: myName })) } catch {}
  }, [salaId, myName])

  // Restaurar la sesión al abrir la app (si recargaste la página, vuelves a tu sala)
  useEffect(() => {
    let saved = null
    try { saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null') } catch {}
    if (!saved || !saved.code || !saved.name) { setRestoring(false); return }
    ;(async () => {
      try {
        const { data: salaData } = await supabase.from('salas').select('*').eq('id', saved.code).single()
        const { data: yo } = await supabase.from('jugadores').select('id').eq('sala_id', saved.code).eq('nombre', saved.name)
        if (!salaData || !yo || yo.length === 0) {
          try { sessionStorage.removeItem(SESSION_KEY) } catch {}
        } else {
          setMyName(saved.name)
          setSalaId(saved.code)
          setSala(salaData)
          setView(salaData.fase === 'lobby' ? 'lobby' : salaData.fase === 'final' ? 'final' : 'game')
        }
      } catch {}
      setRestoring(false)
    })()
  }, [])

  // ── AUTO-REDIRECT based on sala.fase ─────────────────────
  useEffect(() => {
    if (!sala) return
    const fase = sala.fase
    if (fase === 'lobby' && view !== 'lobby') setView('lobby')
    if ((fase === 'launch' || fase === 'invent' || fase === 'vote' || fase === 'results') && view !== 'game') setView('game')
    if (fase === 'final') setView('final')
  }, [sala?.fase])

  // Check if I already voted
  useEffect(() => {
    const myVote = votos.find(v => v.votante === myName && v.ronda === sala?.ronda)
    if (myVote) setVoted(true)
  }, [votos, myName, sala?.ronda])

  // Check if I already sent def
  useEffect(() => {
    const myDef = definiciones.find(d => d.autor === myName && d.ronda === sala?.ronda && d.tipo === 'inventada')
    if (myDef) setDefSent(true)
  }, [definiciones, myName, sala?.ronda])

  // ── ACTIONS ─────────────────────────────────────────────

  async function crearSala() {
    if (!myName.trim()) { setError('Escribe tu nombre'); return }
    setError('')
    setLoading(true)
    // Reintenta si el código aleatorio ya existe
    let code = ''
    let created = false
    for (let intento = 0; intento < 4 && !created; intento++) {
      code = genCode()
      const { error: e } = await supabase.from('salas').insert({ id: code, lanzador: myName.trim(), fase: 'lobby' })
      if (!e) created = true
    }
    if (!created) { setError('No se pudo crear la sala. Intenta de nuevo.'); setLoading(false); return }
    const { error: e2 } = await supabase.from('jugadores').insert({ sala_id: code, nombre: myName.trim(), score: 0 })
    if (e2) { setError('No se pudo crear la sala. Intenta de nuevo.'); setLoading(false); return }
    setSalaId(code)
    const { data } = await supabase.from('salas').select('*').eq('id', code).single()
    setSala(data)
    setLoading(false)
    setView('lobby')
  }

  async function unirseASala() {
    if (!myName.trim()) { setError('Escribe tu nombre'); return }
    if (!joinCode.trim()) { setError('Escribe el código de sala'); return }
    setError('')
    setLoading(true)
    const code = joinCode.trim().toUpperCase()
    const { data: salaData } = await supabase.from('salas').select('*').eq('id', code).single()
    if (!salaData) { setError('Sala no encontrada'); setLoading(false); return }
    const { data: existing } = await supabase.from('jugadores').select('*').eq('sala_id', code).eq('nombre', myName.trim())
    if (!existing || existing.length === 0) {
      // Un jugador nuevo solo puede entrar mientras la sala está en el lobby.
      if (salaData.fase !== 'lobby') {
        setError('Esa partida ya empezó. Solo puedes volver a entrar con el mismo nombre que usabas.')
        setLoading(false)
        return
      }
      const { error: e } = await supabase.from('jugadores').insert({ sala_id: code, nombre: myName.trim(), score: 0 })
      if (e) { setError('No se pudo entrar a la sala. Intenta de nuevo.'); setLoading(false); return }
    }
    setSalaId(code)
    setSala(salaData)
    setLoading(false)
    const f = salaData.fase; if (f === 'lobby') setView('lobby'); else if (f === 'final') setView('final'); else setView('game')
  }

  async function iniciarPartida() {
    await supabase.from('salas').update({ fase: 'launch' }).eq('id', salaId)
    setView('game')
  }

  async function lanzarPalabra() {
    if (!wordInput.trim() || !defInput.trim()) { setError('Completa la palabra y su significado real'); return }
    setError('')
    const { error: e } = await supabase.from('salas')
      .update({ palabra: wordInput.trim(), definicion_real: defInput.trim(), fase: 'invent' })
      .eq('id', salaId)
    if (e) { setError('No se pudo lanzar la palabra. Intenta de nuevo.'); return }
    setWordInput('')
    setDefInput('')
  }

  async function enviarDefinicion() {
    if (!myDef.trim()) { setError('Escribe tu definición'); return }
    const existing = definiciones.find(d => d.autor === myName && d.ronda === sala.ronda && d.tipo === 'inventada')
    if (existing) return
    await supabase.from('definiciones').insert({ sala_id: salaId, ronda: sala.ronda, autor: myName, texto: myDef.trim(), tipo: 'inventada' })
    setMyDef('')
    setDefSent(true)
  }

  async function compilarLista() {
    if (!lanzDef.trim()) { setError('Escribe tu definición inventada'); return }
    // Insert lanzador's own invented def if not already there
    const existing = definiciones.find(d => d.autor === myName && d.ronda === sala.ronda && d.tipo === 'inventada')
    let allDefs = [...definiciones.filter(d => d.ronda === sala.ronda && d.tipo === 'inventada')]
    if (!existing) {
      const { data: newDef } = await supabase.from('definiciones').insert({ sala_id: salaId, ronda: sala.ronda, autor: myName, texto: lanzDef.trim(), tipo: 'inventada' }).select().single()
      if (newDef) allDefs.push(newDef)
    }
    // Build shuffled options and save to Supabase so all devices see same order
    const opts = [
      ...allDefs,
      { id: '__real__', autor: '__real__', texto: sala.definicion_real, tipo: 'real', ronda: sala.ronda }
    ]
    const shuffled = shuffle(opts)
    await supabase.from('salas').update({ fase: 'vote', opciones_orden: shuffled }).eq('id', salaId)
    setLanzDef('')
  }

  async function votar(defId) {
    if (voted) return
    await supabase.from('votos').insert({ sala_id: salaId, ronda: sala.ronda, votante: myName, definicion_id: defId })
    setVoted(true)
  }

  async function revelarResultados() {
    // Evita doble clic: los puntos se suman una sola vez por ronda
    if (revealing || sala.fase !== 'vote') return
    setRevealing(true)
    const pts = computeRoundPts(sala, votos, jugadores)

    // Update scores in DB
    for (const j of jugadores) {
      const earned = pts[j.nombre] || 0
      if (earned > 0) {
        await supabase.from('jugadores').update({ score: j.score + earned }).eq('id', j.id)
      }
    }

    await supabase.from('salas').update({ fase: 'results' }).eq('id', salaId)
    setRevealing(false)
  }

  async function siguienteRonda() {
    if (!nextLanz) return
    await supabase.from('salas').update({
      fase: 'launch', lanzador: nextLanz,
      palabra: '', definicion_real: '',
      ronda: sala.ronda + 1
    }).eq('id', salaId)
    setNextLanz(null)
    setView('game')
  }

  async function terminarPartida() {
    await supabase.from('salas').update({ fase: 'final' }).eq('id', salaId)
    setView('final')
  }

  function salirDeSala() {
    try { sessionStorage.removeItem(SESSION_KEY) } catch {}
    window.location.reload()
  }

  async function copiarCodigo() {
    try {
      await navigator.clipboard.writeText(salaId)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  // ── RENDER HELPERS ───────────────────────────────────────

  const rondaDefs = definiciones.filter(d => d.ronda === sala?.ronda && d.tipo === 'inventada')
  const rondaVotos = votos.filter(v => v.ronda === sala?.ronda)
  const nonLanzJugadores = jugadores.filter(j => j.nombre !== sala?.lanzador)
  const allDefsIn = nonLanzJugadores.every(j => rondaDefs.find(d => d.autor === j.nombre))
  // Count unique voters (avoid duplicates)
  const uniqueVoters = [...new Set(rondaVotos.map(v => v.votante))]
  const allVotesIn = nonLanzJugadores.length > 0 && nonLanzJugadores.every(j => uniqueVoters.includes(j.nombre))
  const myVoteRecord = rondaVotos.find(v => v.votante === myName)
  const medals = ['🥇', '🥈', '🥉']

  // ── SCREENS ──────────────────────────────────────────────

  if (restoring) return (
    <div style={{ ...s.screen, textAlign: 'center', paddingTop: '4rem', color: '#6b6b6b', fontSize: 14 }}>
      Volviendo a tu sala...
    </div>
  )

  if (view === 'home') return (
    <div style={s.screen}>
      <div style={{ textAlign: 'center', padding: '2rem 0 1.5rem' }}>
        <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -2, color: '#1a1a1a' }}>Bleff</div>
        <p style={{ fontSize: 13, color: '#6b6b6b', marginTop: 4 }}>El juego de las definiciones</p>
      </div>
      {error && <div style={s.notifWarn}>{error}</div>}
      {joinCode && <div style={s.notifInfo}>Te invitaron a la sala <strong>{joinCode}</strong>. Escribe tu nombre y pulsa <strong>Unirse</strong>.</div>}
      <div style={s.label}>Tu nombre</div>
      <input style={s.input} value={myName} onChange={e => setMyName(e.target.value)} placeholder="¿Cómo te llamas?" maxLength={18} />
      <div style={s.sep} />
      <Btn primary onClick={crearSala} disabled={loading}>
        {loading ? 'Creando...' : '+ Crear sala nueva'}
      </Btn>
      <div style={{ textAlign: 'center', fontSize: 13, color: '#6b6b6b', margin: '4px 0' }}>o</div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          style={{ ...s.input, marginBottom: 0, textTransform: 'uppercase', letterSpacing: '0.1em' }}
          value={joinCode} onChange={e => setJoinCode(e.target.value.toUpperCase())}
          placeholder="Código de sala" maxLength={6}
        />
        <Btn onClick={unirseASala} disabled={loading} style={{ width: 'auto', whiteSpace: 'nowrap', marginBottom: 0 }}>
          Unirse
        </Btn>
      </div>
    </div>
  )

  if (view === 'lobby') return (
    <div style={s.screen}>
      <div style={s.row}>
        <div style={{ flex: 1 }}>
          <div style={s.label}>Código de sala</div>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '0.15em' }}>{salaId}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={s.label}>Jugadores</div>
          <div style={{ fontSize: 22, fontWeight: 600 }}>{jugadores.length}</div>
        </div>
      </div>
      <div style={s.notifInfo}>Comparte el código <strong>{salaId}</strong> con tus amigos para que se unan.</div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
        <Btn onClick={copiarCodigo} style={{ marginBottom: 0 }}>{copied ? '✓ Copiado' : 'Copiar código'}</Btn>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`Juega Bleff conmigo 🎲 Entra aquí y solo pon tu nombre (sala ${salaId}): ${window.location.origin}/?sala=${salaId}`)}`}
          target="_blank" rel="noreferrer"
          style={{ ...s.btn, textDecoration: 'none', marginBottom: 0 }}>
          Compartir por WhatsApp
        </a>
      </div>
      <div style={{ height: 8 }} />
      <div style={s.card}>
        <div style={{ ...s.label, marginBottom: 10 }}>En sala</div>
        {jugadores.map((j, i) => (
          <div key={j.id} style={s.row}>
            {av(j.nombre, i)}
            <span style={{ flex: 1, fontSize: 13 }}>{j.nombre}</span>
            {j.nombre === myName && <Badge type="blue">Tú</Badge>}
            {j.nombre === sala?.lanzador && <Badge type="purple">Lanzador</Badge>}
          </div>
        ))}
      </div>
      {sala?.lanzador === myName && (
        <>
          {jugadores.length < 3 && (
            <div style={s.notifWarn}>Necesitas al menos 3 jugadores para empezar ({jugadores.length} ahora).</div>
          )}
          {jugadores.length >= 3 && (
            <div style={s.notifSuccess}>¡Listos! {jugadores.length} jugadores en sala.</div>
          )}
          <Btn primary onClick={iniciarPartida} disabled={jugadores.length < 3}>
            ▶ Iniciar partida
          </Btn>
        </>
      )}
      {sala?.lanzador !== myName && (
        <div style={s.notifInfo}>Esperando que el Lanzador inicie la partida...</div>
      )}
      <div style={{ ...s.card, fontSize: 12, color: '#6b6b6b', lineHeight: 1.6 }}>
        <strong style={{ color: '#1a1a1a' }}>Cómo se juega.</strong> Cada ronda, el <em>Lanzador</em> elige una palabra rara y
        conoce su significado real. Los demás inventan definiciones falsas. Luego todos votan cuál creen que es la real:
        +3 por acertar y +1 por cada voto que engañe a otro jugador.
      </div>
      <Btn ghost onClick={salirDeSala}>Salir de la sala</Btn>
    </div>
  )

  if (view === 'game' && sala) {

    // ── LAUNCH ──
    if (sala.fase === 'launch') {
      // Regenerate bank only once per round — always different picks
      if (bankRoundRef.current !== sala.ronda) {
        // Double-shuffle for better randomness
        const pool = shuffle(shuffle(WORD_BANK))
        bankRef.current = pool.slice(0, 8)
        bankRoundRef.current = sala.ronda
      }
      if (isLanzador) return (
        <div style={s.screen}>
          <div style={s.progress}><div style={{ ...s.progress, height: '100%', background: '#1a1a1a', width: '15%', margin: 0 }} /></div>
          <PhaseBadge color="purple">Ronda {sala.ronda} · Fase 1 — Lanzar palabra</PhaseBadge>
          <h2 style={{ marginBottom: 4 }}>Eres el Lanzador</h2>
          <p style={{ marginBottom: 14, fontSize: 13, color: '#6b6b6b' }}>Elige una palabra del banco o escribe la tuya. Solo tú verás el significado real.</p>
          {error && <div style={s.notifWarn}>{error}</div>}
          <div style={{ ...s.label, marginBottom: 8 }}>Banco de palabras</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
            {bankRef.current.map(w => (
              <button key={w.word} data-bank="1" onClick={() => { setWordInput(w.word); setDefInput(w.def) }}
                style={{ padding: '9px 14px', fontSize: 14, fontWeight: 600, border: wordInput === w.word ? '1px solid #185fa5' : '1px solid #e0e0e0', borderRadius: 20, background: wordInput === w.word ? '#e6f1fb' : '#fff', color: wordInput === w.word ? '#042c53' : '#1a1a1a', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                {w.word}
              </button>
            ))}
          </div>
          <button
            onClick={() => { bankRef.current = shuffle(WORD_BANK).slice(0, 8); setBankTick(t => t + 1) }}
            style={{ background: 'none', border: 'none', color: '#185fa5', fontSize: 13, fontFamily: 'Inter, sans-serif', cursor: 'pointer', padding: '2px 0', marginBottom: 4 }}>
            ↻ Mostrar otras palabras
          </button>
          <div style={s.sep} />
          <div style={s.label}>Palabra elegida</div>
          <input style={s.input} value={wordInput} onChange={e => setWordInput(e.target.value)} placeholder="Escribe o selecciona arriba" maxLength={40} />
          <div style={s.label}>Significado real <span style={{ color: '#27500a', fontSize: 11 }}>(solo tú lo ves)</span></div>
          <textarea style={s.textarea} value={defInput} onChange={e => setDefInput(e.target.value)} placeholder="Escribe el significado real..." />
          <Btn primary onClick={lanzarPalabra}>↑ Lanzar la palabra al grupo</Btn>
        </div>
      )

      return (
        <div style={s.screen}>
          <div style={s.progress}><div style={{ ...s.progress, height: '100%', background: '#1a1a1a', width: '15%', margin: 0 }} /></div>
          <PhaseBadge color="blue">Ronda {sala.ronda} · Fase 1 — Esperando</PhaseBadge>
          <div style={{ ...s.wordBox, fontSize: 16, color: '#6b6b6b' }}>Esperando al Lanzador...</div>
          <div style={s.notifInfo}><strong>{sala.lanzador}</strong> está eligiendo la palabra. Aparecerá aquí cuando la lance.</div>
          <div style={s.card}>
            <div style={{ ...s.label, marginBottom: 10 }}>Jugadores en sala</div>
            {jugadores.map((j, i) => (
              <div key={j.id} style={s.row}>
                {av(j.nombre, i)}
                <span style={{ flex: 1, fontSize: 13 }}>{j.nombre}</span>
                {j.nombre === sala.lanzador ? <Badge type="purple">Lanzador</Badge> : <Tag>Jugador</Tag>}
              </div>
            ))}
          </div>
        </div>
      )
    }

    // ── INVENT ──
    if (sala.fase === 'invent') {
      if (isLanzador) return (
        <div style={s.screen}>
          <div style={s.progress}><div style={{ ...s.progress, height: '100%', background: '#1a1a1a', width: '40%', margin: 0 }} /></div>
          <PhaseBadge color="blue">Ronda {sala.ronda} · Fase 2 — Definiciones recibidas</PhaseBadge>
          <div style={s.wordBox}>{sala.palabra}</div>
          {!allDefsIn
            ? <div style={s.notifWarn}>Esperando que todos envíen su definición...</div>
            : <div style={s.notifSuccess}>Todos enviaron. Escribe la tuya y arma la lista.</div>
          }
          <div style={s.card}>
            <div style={{ ...s.label, marginBottom: 10 }}>Estado del grupo</div>
            {nonLanzJugadores.map((j, i) => {
              const sent = !!rondaDefs.find(d => d.autor === j.nombre)
              return (
                <div key={j.id} style={s.row}>
                  {av(j.nombre, jugadores.indexOf(j))}
                  <span style={{ flex: 1, fontSize: 13 }}>{j.nombre}</span>
                  <Badge type={sent ? 'green' : 'amber'}>{sent ? 'Enviada' : 'Pendiente'}</Badge>
                </div>
              )
            })}
          </div>
          {allDefsIn && (
            <>
              <div style={s.card}>
                <div style={{ ...s.label, marginBottom: 10 }}>Definiciones recibidas</div>
                {rondaDefs.filter(d => d.autor !== myName).map((d, i) => (
                  <div key={d.id}>
                    {i > 0 && <div style={{ height: 1, background: '#ebebeb', margin: '8px 0' }} />}
                    <div style={{ fontSize: 11, color: '#6b6b6b', marginBottom: 3, fontWeight: 500 }}>{d.autor}</div>
                    <div style={{ fontSize: 13, lineHeight: 1.5 }}>{d.texto}</div>
                  </div>
                ))}
              </div>
              {error && <div style={s.notifWarn}>{error}</div>}
              <div style={s.label}>Tu definición inventada <span style={{ color: '#6b6b6b' }}>(para confundir)</span></div>
              <textarea style={s.textarea} value={lanzDef} onChange={e => setLanzDef(e.target.value)} placeholder="Inventa algo creíble..." />
              <Btn primary onClick={compilarLista}>≡ Armar lista para votación</Btn>
            </>
          )}
        </div>
      )

      // Player view
      const myDefRecord = rondaDefs.find(d => d.autor === myName)
      return (
        <div style={s.screen}>
          <div style={s.progress}><div style={{ ...s.progress, height: '100%', background: '#1a1a1a', width: '40%', margin: 0 }} /></div>
          <PhaseBadge color="blue">Ronda {sala.ronda} · Fase 2 — Inventar definición</PhaseBadge>
          <div style={s.wordBox}>{sala.palabra}</div>
          <div style={s.notifInfo}>Inventa un significado creíble. Solo el Lanzador lo verá.</div>
          <div style={s.card}>
            <div style={{ ...s.label, marginBottom: 10 }}>Estado del grupo</div>
            {nonLanzJugadores.map((j, i) => {
              const sent = !!rondaDefs.find(d => d.autor === j.nombre)
              const isMe = j.nombre === myName
              return (
                <div key={j.id} style={s.row}>
                  {av(j.nombre, jugadores.indexOf(j))}
                  <span style={{ flex: 1, fontSize: 13 }}>{j.nombre}{isMe ? <Tag style={{ marginLeft: 6 }}> tú</Tag> : ''}</span>
                  <Badge type={sent ? 'green' : 'amber'}>{sent ? 'Enviada' : 'Pendiente'}</Badge>
                </div>
              )
            })}
          </div>
          {myDefRecord || defSent
            ? <div style={s.notifSuccess}>Tu definición fue enviada al Lanzador. Espera que todos terminen.</div>
            : <>
              {error && <div style={s.notifWarn}>{error}</div>}
              <div style={s.label}>Tu definición inventada</div>
              <textarea style={s.textarea} value={myDef} onChange={e => setMyDef(e.target.value)} placeholder="Inventa algo creíble..." />
              <Btn primary onClick={enviarDefinicion}>🔒 Enviar en privado al Lanzador</Btn>
            </>
          }
        </div>
      )
    }

    // ── VOTE ──
    if (sala.fase === 'vote') {
      if (isLanzador) return (
        <div style={s.screen}>
          <div style={s.progress}><div style={{ ...s.progress, height: '100%', background: '#1a1a1a', width: '65%', margin: 0 }} /></div>
          <PhaseBadge color="amber">Ronda {sala.ronda} · Fase 3 — Votación</PhaseBadge>
          <div style={s.wordBox}>{sala.palabra}</div>
          <div style={s.notifWarn}>Eres el Lanzador. No puedes votar. Espera que todos voten.</div>
          <div style={s.card}>
            <div style={{ ...s.label, marginBottom: 10 }}>Estado de votación</div>
            {nonLanzJugadores.map((j, i) => {
              const voted = !!rondaVotos.find(v => v.votante === j.nombre)
              return (
                <div key={j.id} style={s.row}>
                  {av(j.nombre, jugadores.indexOf(j))}
                  <span style={{ flex: 1, fontSize: 13 }}>{j.nombre}</span>
                  <Badge type={voted ? 'green' : 'amber'}>{voted ? 'Votó' : 'Pendiente'}</Badge>
                </div>
              )
            })}
          </div>
          <Btn primary onClick={revelarResultados} disabled={!allVotesIn}>
            👁 Revelar resultados
          </Btn>
        </div>
      )

      // Player vote view
      const myOwnDef = shuffledOpts.find(o => o.tipo === 'inventada' && o.autor === myName)
      return (
        <div style={s.screen}>
          <div style={s.progress}><div style={{ ...s.progress, height: '100%', background: '#1a1a1a', width: '65%', margin: 0 }} /></div>
          <PhaseBadge color="amber">Ronda {sala.ronda} · Fase 3 — Votación</PhaseBadge>
          <div style={s.wordBox}>{sala.palabra}</div>
          <p style={{ marginBottom: 12, fontSize: 13, color: '#6b6b6b' }}>Vota por el significado que crees que es el <strong>real</strong>. No puedes votar por el tuyo.</p>
          {shuffledOpts.map((opt, i) => {
            const isOwn = opt.tipo === 'inventada' && opt.autor === myName
            const isSelected = myVoteRecord ? String(myVoteRecord.definicion_id) === String(opt.id) : selectedDef === opt.id
            return (
              <button key={opt.id}
                disabled={isOwn || voted}
                onClick={() => { if (!isOwn && !voted) setSelectedDef(opt.id) }}
                style={{
                  width: '100%', textAlign: 'left', padding: '12px 14px', marginBottom: 8,
                  borderRadius: 10, fontFamily: 'Inter, sans-serif', fontSize: 13, lineHeight: 1.5,
                  border: isSelected ? '1px solid #185fa5' : '1px solid #e0e0e0',
                  background: isSelected ? '#e6f1fb' : isOwn ? '#f5f5f5' : '#fff',
                  color: isSelected ? '#042c53' : '#1a1a1a',
                  opacity: isOwn ? 0.5 : 1, cursor: isOwn || voted ? 'default' : 'pointer'
                }}>
                <span style={{ fontWeight: 600, color: '#6b6b6b', marginRight: 6 }}>{i + 1}.</span>
                {opt.texto}
                {isOwn && <Tag own style={{ marginLeft: 8 }}>La tuya</Tag>}
              </button>
            )
          })}
          {voted
            ? <div style={{ ...s.notifSuccess, marginTop: 4 }}>Tu voto fue registrado. Esperando al Lanzador...</div>
            : <Btn primary onClick={() => selectedDef && votar(selectedDef)} disabled={!selectedDef} style={{ marginTop: 4 }}>
              ✓ Confirmar mi voto
            </Btn>
          }
        </div>
      )
    }

    // ── RESULTS ──
    if (sala.fase === 'results') {
      const sorted = [...jugadores].sort((a, b) => b.score - a.score)
      const roundPts = computeRoundPts(sala, votos, jugadores)
      return (
        <div style={s.screen}>
          <div style={s.progress}><div style={{ ...s.progress, height: '100%', background: '#1a1a1a', width: '90%', margin: 0 }} /></div>
          <PhaseBadge color="green">Ronda {sala.ronda} · Fase 4 — Resultados</PhaseBadge>
          <div style={{ ...s.wordBox, fontSize: 20, marginBottom: 12 }}>{sala.palabra}</div>

          {shuffledOpts.map((opt, i) => {
            const isReal = opt.tipo === 'real'
            const isLanzDef = opt.tipo === 'inventada' && opt.autor === sala.lanzador
            const optVotos = rondaVotos.filter(v => String(v.definicion_id) === String(opt.id))
            return (
              <div key={opt.id} style={{
                borderRadius: 10, padding: '12px 14px', marginBottom: 8,
                border: isReal ? '1px solid #c0dd97' : '1px solid #ebebeb',
                background: isReal ? '#eaf3de' : '#fff'
              }}>
                <div style={{ fontSize: 13, lineHeight: 1.5, marginBottom: 6, color: isReal ? '#173404' : '#1a1a1a' }}>
                  {opt.texto}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center' }}>
                  {isReal
                    ? <Badge type="green">✓ Real</Badge>
                    : isLanzDef
                      ? <Tag>Inventada por {opt.autor} (Lanzador)</Tag>
                      : <Tag>Inventada por {opt.autor}</Tag>
                  }
                  <span style={{ fontSize: 12, color: '#6b6b6b' }}>
                    {optVotos.length > 0
                      ? <>Votaron: <strong>{optVotos.map(v => v.votante).join(', ')}</strong></>
                      : 'Nadie votó esta'
                    }
                  </span>
                </div>
              </div>
            )
          })}

          <div style={s.sep} />
          <div style={{ ...s.label, marginBottom: 10 }}>Puntaje acumulado</div>
          {sorted.map((j, i) => (
            <ScoreRow key={j.id} player={j} idx={jugadores.indexOf(j)} earned={roundPts[j.nombre] || 0} medal={medals[i]} />
          ))}

          {isLanzador && (
            <>
              <div style={s.sep} />
              <Btn primary onClick={() => setView('nextround')}>→ Siguiente ronda</Btn>
              <Btn ghost onClick={terminarPartida}>🏁 Terminar partida</Btn>
            </>
          )}
          {!isLanzador && (
            <div style={{ ...s.notifInfo, marginTop: 12 }}>Esperando que el Lanzador decida qué sigue...</div>
          )}
        </div>
      )
    }
  }

  // ── NEXT ROUND ──
  if (view === 'nextround') return (
    <div style={s.screen}>
      <h2 style={{ marginBottom: 4 }}>¿Quién lanza la siguiente ronda?</h2>
      <p style={{ fontSize: 13, color: '#6b6b6b', marginBottom: 16, lineHeight: 1.5 }}>
        El Lanzador elige la palabra. Los demás inventan definiciones y votan.
      </p>
      {jugadores.map((j, i) => (
        <div key={j.id}
          onClick={() => setNextLanz(j.nombre)}
          style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px',
            border: nextLanz === j.nombre ? '1px solid #185fa5' : '1px solid #e0e0e0',
            background: nextLanz === j.nombre ? '#e6f1fb' : '#fff',
            borderRadius: 10, cursor: 'pointer', marginBottom: 8
          }}>
          {av(j.nombre, i)}
          <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{j.nombre}</span>
          <span style={{ fontSize: 13, color: '#6b6b6b' }}>{j.score} pts</span>
        </div>
      ))}
      <div style={s.sep} />
      <Btn primary onClick={siguienteRonda} disabled={!nextLanz}>▶ Iniciar ronda</Btn>
      <Btn ghost onClick={terminarPartida}>🏁 Terminar partida</Btn>
    </div>
  )

  // ── FINAL ──
  if (view === 'final' || sala?.fase === 'final') {
    const sorted = [...jugadores].sort((a, b) => b.score - a.score)
    return (
      <div style={s.screen}>
        <div style={{ textAlign: 'center', padding: '1.5rem 0 1rem' }}>
          <div style={{ fontSize: 44 }}>🏆</div>
          <h1 style={{ marginTop: 8 }}>Partida terminada</h1>
          <p style={{ marginTop: 4, fontSize: 13, color: '#6b6b6b' }}>Ronda {sala?.ronda || ''}</p>
        </div>
        {sorted.map((j, i) => (
          <div key={j.id} style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px',
            background: i === 0 ? '#faeeda' : '#f5f5f5', borderRadius: 8, marginBottom: 6
          }}>
            <span style={{ fontSize: 20, minWidth: 28 }}>{medals[i] || ''}</span>
            {av(j.nombre, jugadores.indexOf(j))}
            <span style={{ flex: 1, fontSize: 14, fontWeight: i === 0 ? 600 : 400 }}>{j.nombre}</span>
            <span style={{ fontSize: 18, fontWeight: 600 }}>{j.score} pts</span>
          </div>
        ))}
        <div style={{ marginTop: 16 }}>
          <Btn primary onClick={salirDeSala}>↺ Nueva partida</Btn>
        </div>
      </div>
    )
  }

  return <div style={s.screen}><p>Cargando...</p></div>
}
