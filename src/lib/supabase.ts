import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabase = url && anonKey ? createClient(url, anonKey) : null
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
