import { defineStore } from 'pinia'
import { api } from '@/lib/api-client'
import type { HealthService } from '@/types'

export const useServicesStore = defineStore('services', {
  state: () => ({
    services: [] as HealthService[],
    filters: { city: 'Manta', sector: '', emergency: false, accessibility: '' },
    loading: false,
    error: '',
  }),
  getters: {
    filtered: (state) => state.services.filter((service) => (
      (!state.filters.city || service.city === state.filters.city)
      && (!state.filters.sector || service.sector === state.filters.sector)
      && (!state.filters.emergency || service.emergency)
      && (!state.filters.accessibility || service.accessibility.join(' ').toLowerCase().includes(state.filters.accessibility.toLowerCase()))
    )),
  },
  actions: {
    async loadServices() {
      this.loading = true
      this.error = ''
      try {
        this.services = await api<HealthService[]>('/api/services')
      } catch (cause) {
        this.services = []
        this.error = cause instanceof Error ? cause.message : 'No se pudieron cargar los servicios.'
      } finally {
        this.loading = false
      }
    },
    resetFilters() {
      this.filters = { city: 'Manta', sector: '', emergency: false, accessibility: '' }
    },
  },
})
