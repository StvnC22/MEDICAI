import { createClient } from '@supabase/supabase-js'
import { getSupabaseEnv, publicServerEnv } from './env.js'
export function getAdminSupabase() { const env = getSupabaseEnv(); const { supabaseUrl } = publicServerEnv(); if (!supabaseUrl) throw new Error('Supabase URL is not configured'); return createClient(supabaseUrl, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } }) }
