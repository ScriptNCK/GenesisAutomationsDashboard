import { createClient } from '@supabase/supabase-js'

// Fallback placeholders prevent module-level crash during Next.js static analysis.
// Real values must be set in .env.local before running the app.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
