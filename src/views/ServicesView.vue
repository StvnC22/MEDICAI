<script setup lang="ts">
import { onMounted } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import ServiceCard from '@/components/health/ServiceCard.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'
import { useServicesStore } from '@/stores/services.store'

const store = useServicesStore()
onMounted(() => void store.loadServices())
</script>

<template>
  <AppLayout>
    <section class="page-heading">
      <div>
        <p class="eyebrow">Directorio</p>
        <h1>Servicios de salud</h1>
        <p>Resultados registrados; MedicAI no confirma cupos ni atención en tiempo real.</p>
      </div>
    </section>
    <form class="filters" @submit.prevent>
      <label>Ciudad<input v-model="store.filters.city" placeholder="Manta" /></label>
      <label>Sector<input v-model="store.filters.sector" placeholder="Ej. Norte" /></label>
      <label>Accesibilidad<input v-model="store.filters.accessibility" placeholder="Ej. silla de ruedas" /></label>
      <label class="check-label"><input v-model="store.filters.emergency" type="checkbox" /> Solo emergencia</label>
      <button class="text-button" type="button" @click="store.resetFilters">Limpiar</button>
    </form>
    <ErrorAlert v-if="store.error" :message="store.error" />
    <div v-if="store.filtered.length" class="service-list">
      <ServiceCard v-for="service in store.filtered" :key="service.id" :service="service" />
    </div>
    <EmptyState v-else-if="!store.loading && !store.error" title="No encontramos servicios con esos filtros" detail="Prueba con otra ciudad, sector o tipo de servicio." />
  </AppLayout>
</template>
