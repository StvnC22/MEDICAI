import type { VercelRequest } from '@vercel/node'
import { verifyToken } from '@clerk/backend'
import { getClerkEnv } from './env.js'
import { ApiError, unauthenticated } from './errors.js'
import { getAdminSupabase } from './supabase-admin.js'

export async function requireUser(req: VercelRequest) {
  const header = req.headers.authorization
  const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined
  if (!token) throw unauthenticated()

  try {
    const payload = await verifyToken(token, { secretKey: getClerkEnv().CLERK_SECRET_KEY })
    if (!payload.sub) throw unauthenticated()

    // The Clerk webhook enriches this profile when available. This lightweight
    // upsert makes the product usable immediately even if that webhook is delayed.
    const { error } = await getAdminSupabase()
      .from('profiles')
      .upsert({ clerk_user_id: payload.sub }, { onConflict: 'clerk_user_id', ignoreDuplicates: true })
    if (error) throw error

    return { clerkUserId: payload.sub, token }
  } catch (error) {
    if (error instanceof ApiError) throw error
    throw unauthenticated()
  }
}

export async function requireRole(req: VercelRequest, roles: Array<'OPERATOR' | 'ADMIN'>) {
  const user = await requireUser(req)
  const client = getAdminSupabase()
  const { data, error } = await client
    .from('profiles')
    .select('role')
    .eq('clerk_user_id', user.clerkUserId)
    .maybeSingle()

  if (error || !data || !roles.includes(data.role as 'OPERATOR' | 'ADMIN')) {
    throw new ApiError('FORBIDDEN', 'No tienes permiso para realizar esta acción.', 403)
  }
  return user
}
