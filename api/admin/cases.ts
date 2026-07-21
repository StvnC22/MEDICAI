import type { VercelRequest, VercelResponse } from '@vercel/node'
import { requireRole } from '../_lib/auth.js'
import { getAdminSupabase } from '../_lib/supabase-admin.js'
import { toServiceDto } from '../_lib/health/mappers.js'
import { handleError, json } from '../_lib/response.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') return res.status(405).end()
  try {
    await requireRole(req, ['OPERATOR', 'ADMIN'])
    const client = getAdminSupabase()
    const [cases, followups, services, content] = await Promise.all([
      client.from('health_cases').select('*').order('created_at', { ascending: false }).limit(100),
      client.from('case_followups').select('*').order('scheduled_at').limit(100),
      client.from('health_services').select('*').order('updated_at', { ascending: false }).limit(100),
      client.from('approved_health_content').select('*').order('updated_at', { ascending: false }).limit(100),
    ])
    if (cases.error) throw cases.error
    if (followups.error) throw followups.error
    if (services.error) throw services.error
    if (content.error) throw content.error

    return json(res, 200, {
      cases: (cases.data ?? []).map((item) => ({
        id: item.id,
        priority: item.priority,
        priorityScore: item.priority_score,
        status: item.status,
        reason: item.reason,
        summary: item.summary ?? undefined,
        warningSigns: item.warning_signs ?? [],
        requiresHumanReview: item.requires_human_review,
        createdAt: item.created_at,
      })),
      followups: (followups.data ?? []).map((item) => ({
        id: item.id,
        type: item.type,
        status: item.status,
        scheduledAt: item.scheduled_at,
        outcome: item.outcome ?? undefined,
      })),
      services: (services.data ?? []).map(toServiceDto),
      content: (content.data ?? []).map((item) => ({
        id: item.id,
        title: item.title,
        body: item.body,
        topic: item.topic,
        sourceUrl: item.source_url,
        active: item.active,
        isDemo: item.is_demo,
        status: item.approval_status,
      })),
    })
  } catch (error) {
    return handleError(res, error)
  }
}
