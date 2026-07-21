import type { VercelRequest, VercelResponse } from '@vercel/node'
import { requireUser } from '../_lib/auth.js'
import { getAdminSupabase } from '../_lib/supabase-admin.js'
import { ApiError } from '../_lib/errors.js'
import { handleError, json } from '../_lib/response.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') return res.status(405).end()

  try {
    const user = await requireUser(req)
    const id = String(req.query.id)
    const client = getAdminSupabase()
    const { data: item, error: caseError } = await client
      .from('health_cases')
      .select('*')
      .eq('id', id)
      .eq('clerk_user_id', user.clerkUserId)
      .maybeSingle()
    if (caseError) throw caseError
    if (!item) throw new ApiError('CASE_NOT_FOUND', 'No encontramos ese caso.', 404)

    const [followups, actions] = await Promise.all([
      client.from('case_followups').select('*').eq('case_id', id).order('scheduled_at'),
      client.from('case_actions').select('*').eq('case_id', id).order('created_at'),
    ])
    if (followups.error) throw followups.error
    if (actions.error) throw actions.error

    return json(res, 200, {
      case: {
        id: item.id,
        priority: item.priority,
        priorityScore: item.priority_score,
        status: item.status,
        reason: item.reason,
        summary: item.summary ?? undefined,
        warningSigns: item.warning_signs ?? [],
        requiresHumanReview: item.requires_human_review,
        createdAt: item.created_at,
      },
      followups: (followups.data ?? []).map((followup) => ({
        id: followup.id,
        type: followup.type,
        status: followup.status,
        scheduledAt: followup.scheduled_at,
        outcome: followup.outcome ?? undefined,
      })),
      actions: actions.data ?? [],
    })
  } catch (error) {
    return handleError(res, error)
  }
}
