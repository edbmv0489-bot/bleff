import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://xcvriilwyyclhvgytgvo.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhjdnJpaWx3eXljbGh2Z3l0Z3ZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwOTc0MDgsImV4cCI6MjA5NTY3MzQwOH0.CaOvuQ0nsC_zK06Od5y8JNWtjd0UxUxrlyJfeWSfVQE'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
