import type { VercelRequest, VercelResponse } from '@vercel/node'
import { requireUser } from '../_lib/auth.js'
import { getAdminSupabase } from '../_lib/supabase-admin.js'
import { ApiError } from '../_lib/errors.js'
import { handleError, json } from '../_lib/response.js'

type MessageMetadata = { priority?: string }

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') return res.status(405).end()

  try {
    const user = await requireUser(req)
    const id = String(req.query.id)
    const client = getAdminSupabase()
    const { data: conversation, error: conversationError } = await client
      .from('conversations')
      .select('id,title,updated_at')
      .eq('id', id)
      .eq('clerk_user_id', user.clerkUserId)
      .maybeSingle()
    if (conversationError) throw conversationError
    if (!conversation) {
      throw new ApiError('CONVERSATION_NOT_FOUND', 'No encontramos esa conversación.', 404)
    }

    const { data: messages, error: messagesError } = await client
      .from('messages')
      .select('id,role,content,created_at,metadata')
      .eq('conversation_id', id)
      .order('created_at')
    if (messagesError) throw messagesError

    return json(res, 200, {
      id: conversation.id,
      title: conversation.title,
      updatedAt: conversation.updated_at,
      messages: (messages ?? []).map((message) => ({
        id: message.id,
        role: message.role === 'USER' ? 'user' : 'assistant',
        content: message.content,
        createdAt: message.created_at,
        priority: (message.metadata as MessageMetadata).priority,
      })),
    })
  } catch (error) {
    return handleError(res, error)
  }
}
