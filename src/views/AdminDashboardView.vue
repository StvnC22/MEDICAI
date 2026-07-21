<script setup lang="ts">
import { onMounted } from 'vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import AppCard from '@/components/common/AppCard.vue'
import AppButton from '@/components/common/AppButton.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'
import { useAdminStore } from '@/stores/admin.store'

const store = useAdminStore()
onMounted(() => void store.loadDashboard())
</script>

<template>
  <AdminLayout>
    <section class="page-heading">
      <div>
        <p class="eyebrow">Operación</p>
        <h1>Panel administrativo</h1>
        <p>Los permisos se validan de nuevo en cada Function del servidor.</p>
      </div>
    </section>
    <ErrorAlert v-if="store.error" :message="store.error" />
    <p v-if="store.notice" class="success-message">{{ store.notice }}</p>
    <section class="dashboard-grid">
      <AppCard title="Casos para revisión"><strong class="metric-value">{{ store.pendingReviews.length }}</strong><p>Solicitudes con revisión humana requerida.</p></AppCard>
      <AppCard title="Seguimientos"><strong class="metric-value">{{ store.followups.length }}</strong><p>Acciones pendientes o ya registradas.</p></AppCard>
      <AppCard title="Servicios"><strong class="metric-value">{{ store.services.length }}</strong><p>Registros del directorio.</p><RouterLink to="/admin/services">Gestionar</RouterLink></AppCard>
    </section>
    <AppCard title="Procesar seguimientos" class="admin-action-card">
      <p>Solo se registran las acciones que no requieren comunicación externa ni proveedor adicional.</p>
      <AppButton :loading="store.loading" @click="store.processFollowups">Procesar seguimientos</AppButton>
    </AppCard>
  </AdminLayout>
</template>
