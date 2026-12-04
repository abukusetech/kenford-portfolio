import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

// Keep the admin session scoped to this browser tab. This prevents other
// development previews/tabs from racing to rotate one shared refresh token.
const authStorage = typeof window !== 'undefined' ? window.sessionStorage : undefined

export const supabase = url && anonKey ? createClient(url, anonKey, {
  auth: {
    storage: authStorage,
    storageKey: 'kenford-portfolio-auth-v2',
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
