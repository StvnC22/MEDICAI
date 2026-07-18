import { createClient } from '@supabase/supabase-js'
import { publicServerEnv } from './env.js'
export function getUserSupabase(token: string) { const { supabaseUrl, supabasePublishableKey } = publicServerEnv(); if (!supabaseUrl || !supabasePublishableKey) throw new Error('Supabase is not configured'); return createClient(supabaseUrl, supabasePublishableKey, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false, autoRefreshToken: false } }) }
