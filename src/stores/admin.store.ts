import { defineStore } from 'pinia'
import { api } from '@/lib/api-client'
import type { Followup, HealthCase, HealthService } from '@/types'

export const useAdminStore = defineStore('admin', {
  state: () => ({ cases: [] as HealthCase[], pendingReviews: [] as HealthCase[], followups: [] as Followup[], services: [] as HealthService[], content: [] as { id: string; title: string; status: string }[], loading: false }),
  actions: { async loadDashboard() { this.loading = true; try { const data = await api<{ cases: HealthCase[]; followups: Followup[]; services: HealthService[]; content: { id: string; title: string; status: string }[] }>('/api/admin/cases'); this.cases = data.cases; this.followups = data.followups; this.services = data.services; this.content = data.content; this.pendingReviews = data.cases.filter((item) => item.requiresHumanReview) } finally { this.loading = false } } },
})
