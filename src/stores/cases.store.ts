import { defineStore } from 'pinia'
import { api } from '@/lib/api-client'
import type { Followup, HealthCase } from '@/types'

interface CaseDetailResponse {
  case: HealthCase
  followups: Followup[]
}

export const useCasesStore = defineStore('cases', {
  state: () => ({
    cases: [] as HealthCase[],
    activeCase: null as HealthCase | null,
    followups: [] as Followup[],
    loading: false,
    error: '',
  }),
  actions: {
    async loadCases() {
      this.loading = true
      this.error = ''
      try {
        this.cases = await api<HealthCase[]>('/api/cases')
      } catch (cause) {
        this.cases = []
        this.error = cause instanceof Error ? cause.message : 'No se pudieron cargar tus casos.'
      } finally {
        this.loading = false
      }
    },

    async loadCase(id: string) {
      this.loading = true
      this.error = ''
      this.activeCase = null
      try {
        const detail = await api<CaseDetailResponse>(`/api/cases/${id}`)
        this.activeCase = detail.case
        this.followups = detail.followups
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudo cargar ese caso.'
      } finally {
        this.loading = false
      }
    },

    async requestReview(caseId: string) {
      this.error = ''
      try {
        await api(`/api/cases/review-request`, {
          method: 'POST',
          body: JSON.stringify({ caseId }),
        })
        if (this.activeCase) {
          this.activeCase.requiresHumanReview = true
          this.activeCase.status = 'IN_REVIEW'
        }
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudo solicitar la revisión.'
      }
    },
  },
})
