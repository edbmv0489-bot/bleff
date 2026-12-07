// Ping diario a Supabase para que el proyecto gratuito no se pause por inactividad.
// Lo ejecuta Vercel Cron (ver vercel.json). Usa la misma URL y clave pública (anon) que la app.
const URL_ = process.env.REACT_APP_SUPABASE_URL || 'https://xcvriilwyyclhvgytgvo.supabase.co'
const KEY = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhjdnJpaWx3eXljbGh2Z3l0Z3ZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwOTc0MDgsImV4cCI6MjA5NTY3MzQwOH0.CaOvuQ0nsC_zK06Od5y8JNWtjd0UxUxrlyJfeWSfVQE'

module.exports = async (req, res) => {
  try {
    const r = await fetch(`${URL_}/rest/v1/salas?select=id&limit=1`, {
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}` },
    })
    res.status(200).json({ ok: r.ok, status: r.status, at: new Date().toISOString() })
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e) })
  }
}
