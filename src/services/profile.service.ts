import { api } from '@/lib/api-client'
export const loadProfile = () => api('/api/profile')
export const saveProfile = (profile: Record<string, unknown>) => api('/api/profile', { method: 'PATCH', body: JSON.stringify(profile) })
