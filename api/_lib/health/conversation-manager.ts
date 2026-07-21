import { getAdminSupabase } from '../supabase-admin.js'

export async function ensureConversation(
  clerkUserId: string,
  id?: string,
  title = 'Nueva orientación',
) {
  const client = getAdminSupabase()

  if (id) {
    const { data, error } = await client
      .from('conversations')
      .select('id,title')
      .eq('id', id)
      .eq('clerk_user_id', clerkUserId)
      .maybeSingle()
    if (error) throw error

    if (data) {
      if (data.title === 'Nueva orientación' && title !== 'Nueva orientación') {
        const { error: updateError } = await client
          .from('conversations')
          .update({ title: title.slice(0, 120) })
          .eq('id', data.id)
        if (updateError) throw updateError
      }
      return data.id
    }
  }

  const conversationId = id ?? crypto.randomUUID()
  const { error } = await client
    .from('conversations')
    .insert({ id: conversationId, clerk_user_id: clerkUserId, title: title.slice(0, 120) })
  if (error) throw error
  return conversationId
}

export async function saveMessage(
  conversationId: string,
  role: 'USER' | 'ASSISTANT',
  content: string,
  metadata: Record<string, unknown> = {},
) {
  const { error } = await getAdminSupabase()
    .from('messages')
    .insert({ conversation_id: conversationId, role, content, metadata })
  if (error) throw error
}
