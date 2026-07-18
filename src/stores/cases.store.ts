import { defineStore } from 'pinia'
import { api } from '@/lib/api-client'
import type { Followup, HealthCase } from '@/types'

const DEMO_CASE: HealthCase = { id: 'demo-case-01', priority: 'PREVENTIVE', priorityScore: 20, status: 'OPEN', reason: 'Orientación general de demostración', warningSigns: [], requiresHumanReview: false, createdAt: new Date().toISOString(), summary: 'Caso de ejemplo; no representa atención médica.' }

export const useCasesStore = defineStore('cases', {
  state: () => ({ cases: [] as HealthCase[], activeCase: null as HealthCase | null, followups: [] as Followup[], loading: false, error: '' }),
  actions: {
    async loadCases() { this.loading = true; try { this.cases = await api<HealthCase[]>('/api/cases') } catch { this.cases = [DEMO_CASE] } finally { this.loading = false } },
    async loadCase(id: string) { await this.loadCases(); this.activeCase = this.cases.find((item) => item.id === id) ?? null },
    async requestReview(caseId: string) { await api(`/api/cases/review-request`, { method: 'POST', body: JSON.stringify({ caseId }) }); if (this.activeCase) this.activeCase.requiresHumanReview = true },
  },
})
