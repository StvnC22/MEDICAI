import { z } from 'zod'

const clerkSchema = z.object({ CLERK_SECRET_KEY: z.string().min(1), CLERK_WEBHOOK_SIGNING_SECRET: z.string().min(1).optional() })
const supabaseSchema = z.object({ SUPABASE_SERVICE_ROLE_KEY: z.string().min(1) })
const openAiSchema = z.object({ OPENAI_API_KEY: z.string().min(1) })
export const publicServerEnv = () => ({ supabaseUrl: process.env.VITE_SUPABASE_URL, supabasePublishableKey: process.env.VITE_SUPABASE_PUBLISHABLE_KEY })
export function getClerkEnv() { return clerkSchema.parse(process.env) }
export function getSupabaseEnv() { return supabaseSchema.parse(process.env) }
export function getOpenAiEnv() { return openAiSchema.parse(process.env) }
export function hasServerConfiguration() { return clerkSchema.safeParse(process.env).success && supabaseSchema.safeParse(process.env).success }
export const modelName = () => process.env.OPENAI_MODEL || 'gpt-5.6'
