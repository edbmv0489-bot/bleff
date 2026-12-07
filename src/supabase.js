import { createClient } from '@supabase/supabase-js'
import { createMockClient } from './mockSupabase'

// Por defecto usa el proyecto de producción. Para pruebas locales se puede
// apuntar a otro backend con REACT_APP_SUPABASE_URL / REACT_APP_SUPABASE_ANON_KEY.
// Con REACT_APP_DEMO=1 se usa una base de datos simulada en el navegador (modo demo).
const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL || 'https://xcvriilwyyclhvgytgvo.supabase.co'
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhjdnJpaWx3eXljbGh2Z3l0Z3ZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwOTc0MDgsImV4cCI6MjA5NTY3MzQwOH0.CaOvuQ0nsC_zK06Od5y8JNWtjd0UxUxrlyJfeWSfVQE'

export const DEMO = process.env.REACT_APP_DEMO === '1'
export const supabase = DEMO ? createMockClient() : createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
