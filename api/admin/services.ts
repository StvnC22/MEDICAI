import type { VercelRequest, VercelResponse } from '@vercel/node'
import { z } from 'zod'
import { requireRole } from '../_lib/auth.js'
import { getAdminSupabase } from '../_lib/supabase-admin.js'
import { toServiceDto } from '../_lib/health/mappers.js'
import { handleError, json } from '../_lib/response.js'

const schema = z.object({
  name: z.string().min(2).max(160),
  city: z.string().min(2).max(80),
  serviceType: z.string().min(2).max(80),
  address: z.string().min(2).max(260),
  sourceUrl: z.string().url(),
  emergency: z.boolean().default(false),
  accessibility: z.array(z.string()).default([]),
  specialties: z.array(z.string()).default([]),
  isDemo: z.boolean().default(false),
})

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    await requireRole(req, ['ADMIN'])
    const client = getAdminSupabase()
    if (req.method === 'GET') {
      const { data, error } = await client.from('health_services').select('*').order('updated_at', { ascending: false })
      if (error) throw error
      return json(res, 200, (data ?? []).map(toServiceDto))
    }
    if (req.method === 'POST') {
      const input = schema.parse(req.body)
      const { data, error } = await client
        .from('health_services')
        .insert({
          name: input.name,
          city: input.city,
          service_type: input.serviceType,
          address: input.address,
          source_url: input.sourceUrl,
          emergency: input.emergency,
          accessibility: input.accessibility,
          specialties: input.specialties,
          is_demo: input.isDemo,
          active: false,
        })
        .select()
        .single()
      if (error) throw error
      return json(res, 201, toServiceDto(data))
    }
    return res.status(405).end()
  } catch (error) {
    return handleError(res, error)
  }
}
