import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

// Use shared browser storage so Supabase can coordinate token refreshes
// across tabs with its browser lock. Tab-only storage creates independent
// copies of refresh tokens, which can invalidate one another.
export const supabase = url && anonKey ? createClient(url, anonKey, {
  auth: {
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
    storageKey: 'kenford-portfolio-auth-v3',
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
}) : null

export const ADMIN_EMAIL = 'abukusekenford@gmail.com'

export interface PortfolioProject {
  id: string
  title: string
  category: string
  description: string
  thumbnail_url: string
  project_url: string
  alt_text: string
  sort_order: number
}
