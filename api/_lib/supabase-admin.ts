import { createClient } from '@supabase/supabase-js'
import { getSupabaseEnv, publicServerEnv } from './env.js'

export function getAdminSupabase() {
  const { secretKey } = getSupabaseEnv()
  const { supabaseUrl } = publicServerEnv()
  if (!supabaseUrl) throw new Error('Supabase URL is not configured')

  return createClient(supabaseUrl, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
