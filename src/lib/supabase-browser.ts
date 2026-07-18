import { createClient, type SupabaseClient } from '@supabase/supabase-js'

type ClerkSession = { getToken: () => Promise<string | null> }
type ClerkBrowser = { session?: ClerkSession }

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined

export const supabase: SupabaseClient | null = url && key
  ? createClient(url, key, {
      accessToken: async () => (window as Window & { Clerk?: ClerkBrowser }).Clerk?.session?.getToken() ?? null,
    })
  : null
