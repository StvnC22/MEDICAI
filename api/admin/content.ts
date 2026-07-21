import type { VercelRequest, VercelResponse } from '@vercel/node'
import { z } from 'zod'
import { requireRole } from '../_lib/auth.js'
import { getAdminSupabase } from '../_lib/supabase-admin.js'
import { handleError, json } from '../_lib/response.js'

const schema = z.object({
  title: z.string().min(2).max(180),
  body: z.string().min(10).max(12000),
  topic: z.string().min(2).max(80),
  sourceUrl: z.string().url(),
  isDemo: z.boolean().default(false),
})

const toContentDto = (item: {
  id: string; title: string; body: string; topic: string; source_url: string; active: boolean; is_demo: boolean; approval_status: string
}) => ({
  id: item.id,
  title: item.title,
  body: item.body,
  topic: item.topic,
  sourceUrl: item.source_url,
  active: item.active,
  isDemo: item.is_demo,
  status: item.approval_status,
})

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    await requireRole(req, ['ADMIN'])
    const client = getAdminSupabase()
    if (req.method === 'GET') {
      const { data, error } = await client.from('approved_health_content').select('*').order('updated_at', { ascending: false })
      if (error) throw error
      return json(res, 200, (data ?? []).map(toContentDto))
    }
    if (req.method === 'POST') {
      const input = schema.parse(req.body)
      const { data, error } = await client
        .from('approved_health_content')
        .insert({
          title: input.title,
          body: input.body,
          topic: input.topic,
          source_url: input.sourceUrl,
          is_demo: input.isDemo,
          active: false,
          approval_status: 'DRAFT',
        })
        .select()
        .single()
      if (error) throw error
      return json(res, 201, toContentDto(data))
    }
    return res.status(405).end()
  } catch (error) {
    return handleError(res, error)
  }
}
