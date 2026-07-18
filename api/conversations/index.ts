import type { VercelRequest, VercelResponse } from '@vercel/node'
import { requireUser } from '../_lib/auth.js'
import { getAdminSupabase } from '../_lib/supabase-admin.js'
import { ensureConversation } from '../_lib/health/conversation-manager.js'
import { handleError, json } from '../_lib/response.js'
export default async function handler(req: VercelRequest, res: VercelResponse) { try { const user = await requireUser(req); const client = getAdminSupabase(); if (req.method === 'GET') { const { data, error } = await client.from('conversations').select('id,title,updated_at').eq('clerk_user_id', user.clerkUserId).order('updated_at', { ascending: false }); if (error) throw error; return json(res, 200, (data ?? []).map((item) => ({ id: item.id, title: item.title, updatedAt: item.updated_at }))) } if (req.method === 'POST') { const title = typeof req.body?.title === 'string' ? req.body.title : 'Nueva orientación'; const id = await ensureConversation(user.clerkUserId, undefined, title); return json(res, 201, { id, title }) } return res.status(405).end() } catch (error) { return handleError(res, error) } }
