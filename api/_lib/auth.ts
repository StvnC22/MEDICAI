import type { VercelRequest } from '@vercel/node'
import { verifyToken } from '@clerk/backend'
import { getClerkEnv } from './env.js'
import { ApiError, unauthenticated } from './errors.js'
import { getAdminSupabase } from './supabase-admin.js'

export async function requireUser(req: VercelRequest) {
  const header = req.headers.authorization
  const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined
  if (!token) throw unauthenticated()
  try { const payload = await verifyToken(token, { secretKey: getClerkEnv().CLERK_SECRET_KEY }); if (!payload.sub) throw unauthenticated(); return { clerkUserId: payload.sub, token } } catch { throw unauthenticated() }
}

export async function requireRole(req: VercelRequest, roles: Array<'OPERATOR' | 'ADMIN'>) {
  const user = await requireUser(req); const client = getAdminSupabase(); const { data, error } = await client.from('profiles').select('role').eq('clerk_user_id', user.clerkUserId).maybeSingle(); if (error || !data || !roles.includes(data.role as 'OPERATOR' | 'ADMIN')) throw new ApiError('FORBIDDEN', 'No tienes permiso para realizar esta acción.', 403); return user
}
