import { getAdminSupabase } from '../supabase-admin.js'
export interface ContentRecord { id: string; title: string; body: string; source_url: string | null; is_demo: boolean }
export async function searchApprovedContent(term: string) { const { data } = await getAdminSupabase().from('approved_health_content').select('id,title,body,source_url,is_demo').eq('active', true).eq('approval_status', 'APPROVED').or(`title.ilike.%${term.slice(0,40)}%,body.ilike.%${term.slice(0,40)}%`).limit(4); return (data ?? []) as ContentRecord[] }
