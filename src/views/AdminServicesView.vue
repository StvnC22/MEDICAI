<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import ServiceCard from '@/components/health/ServiceCard.vue'
import AppButton from '@/components/common/AppButton.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'
import { useAdminStore } from '@/stores/admin.store'

const store = useAdminStore()
const form = reactive({
  name: '', city: 'Manta', serviceType: '', address: '', sourceUrl: '', emergency: false,
  accessibilityText: '', specialtiesText: '', isDemo: false,
})

onMounted(() => void store.loadDashboard())

async function createDraft() {
  await store.createService({
    name: form.name,
    city: form.city,
    serviceType: form.serviceType,
    address: form.address,
    sourceUrl: form.sourceUrl,
    emergency: form.emergency,
    accessibility: form.accessibilityText.split(',').map((value) => value.trim()).filter(Boolean),
    specialties: form.specialtiesText.split(',').map((value) => value.trim()).filter(Boolean),
    isDemo: form.isDemo,
  })
}
</script>

<template>
  <AdminLayout>
    <section class="page-heading"><div><p class="eyebrow">Datos verificados</p><h1>Gestión de servicios</h1><p>Cada borrador requiere una fuente comprobable antes de activarse.</p></div></section>
    <ErrorAlert v-if="store.error" :message="store.error" />
    <p v-if="store.notice" class="success-message">{{ store.notice }}</p>
    <form class="admin-form" @submit.prevent="createDraft">
      <label>Nombre<input v-model="form.name" required /></label>
      <label>Ciudad<input v-model="form.city" required /></label>
      <label>Tipo de servicio<input v-model="form.serviceType" required /></label>
      <label>Dirección registrada<input v-model="form.address" required /></label>
      <label>Fuente oficial<input v-model="form.sourceUrl" type="url" required /></label>
      <label>Accesibilidad (separada por comas)<input v-model="form.accessibilityText" /></label>
      <label>Especialidades (separadas por comas)<input v-model="form.specialtiesText" /></label>
      <label class="check-label"><input v-model="form.emergency" type="checkbox" /> Servicio de emergencia</label>
      <label class="check-label"><input v-model="form.isDemo" type="checkbox" /> Información de demostración</label>
      <AppButton type="submit" :loading="store.loading">Guardar borrador</AppButton>
    </form>
    <div class="service-list">
      <article v-for="service in store.services" :key="service.id" class="admin-service-row">
        <ServiceCard :service="service" />
        <AppButton variant="secondary" @click="store.setServiceActive(service.id, !service.active)">
          {{ service.active ? 'Desactivar' : 'Activar' }}
        </AppButton>
      </article>
    </div>
  </AdminLayout>
</template>
