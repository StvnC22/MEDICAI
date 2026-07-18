import { supabase } from '@/lib/supabase-browser'
export function useSupabase() { return { supabase, configured: Boolean(supabase) } }
