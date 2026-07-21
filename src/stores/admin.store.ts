import { defineStore } from 'pinia'
import { api } from '@/lib/api-client'
import type { Followup, HealthCase, HealthService } from '@/types'

export interface AdminContent {
  id: string
  title: string
  body: string
  topic: string
  sourceUrl: string
  active: boolean
  isDemo: boolean
  status: 'DRAFT' | 'APPROVED' | 'REJECTED'
}

type ServiceDraft = {
  name: string
  city: string
  serviceType: string
  address: string
  sourceUrl: string
  emergency: boolean
  accessibility: string[]
  specialties: string[]
  isDemo: boolean
}

type ContentDraft = {
  title: string
  body: string
  topic: string
  sourceUrl: string
  isDemo: boolean
}

export const useAdminStore = defineStore('admin', {
  state: () => ({
    cases: [] as HealthCase[],
    pendingReviews: [] as HealthCase[],
    followups: [] as Followup[],
    services: [] as HealthService[],
    content: [] as AdminContent[],
    loading: false,
    error: '',
    notice: '',
  }),
  actions: {
    async loadDashboard() {
      this.loading = true
      this.error = ''
      try {
        const data = await api<{
          cases: HealthCase[]
          followups: Followup[]
          services: HealthService[]
          content: AdminContent[]
        }>('/api/admin/cases')
        this.cases = data.cases
        this.followups = data.followups
        this.services = data.services
        this.content = data.content
        this.pendingReviews = data.cases.filter((item) => item.requiresHumanReview)
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudo cargar el panel administrativo.'
      } finally {
        this.loading = false
      }
    },

    async createService(draft: ServiceDraft) {
      this.error = ''
      this.notice = ''
      try {
        await api<HealthService>('/api/admin/services', { method: 'POST', body: JSON.stringify(draft) })
        this.notice = 'Borrador de servicio guardado. Verifica la fuente antes de activarlo.'
        await this.loadDashboard()
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudo guardar el servicio.'
      }
    },

    async setServiceActive(id: string, active: boolean) {
      this.error = ''
      try {
        await api('/api/admin/service-update', { method: 'PATCH', body: JSON.stringify({ id, active }) })
        this.notice = active ? 'Servicio activado.' : 'Servicio desactivado.'
        await this.loadDashboard()
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudo actualizar el servicio.'
      }
    },

    async createContent(draft: ContentDraft) {
      this.error = ''
      this.notice = ''
      try {
        await api<AdminContent>('/api/admin/content', { method: 'POST', body: JSON.stringify(draft) })
        this.notice = 'Contenido guardado como borrador pendiente de aprobación.'
        await this.loadDashboard()
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudo guardar el contenido.'
      }
    },

    async approveContent(id: string) {
      this.error = ''
      try {
        await api('/api/admin/content-update', {
          method: 'PATCH',
          body: JSON.stringify({ id, approvalStatus: 'APPROVED', active: true }),
        })
        this.notice = 'Contenido aprobado y activado.'
        await this.loadDashboard()
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudo aprobar el contenido.'
      }
    },

    async processFollowups() {
      this.error = ''
      this.notice = ''
      try {
        const result = await api<{ processed: string[]; message: string }>('/api/admin/process-followups', { method: 'POST' })
        this.notice = result.message
        await this.loadDashboard()
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudieron procesar los seguimientos.'
      }
    },
  },
})
