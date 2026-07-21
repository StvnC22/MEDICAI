<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { ArrowUpRight, Compass, MessageCircleHeart, ShieldCheck } from 'lucide-vue-next'
import AppLayout from '@/layouts/AppLayout.vue'
import AppCard from '@/components/common/AppCard.vue'
import CaseSummaryCard from '@/components/health/CaseSummaryCard.vue'
import FollowupCard from '@/components/health/FollowupCard.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'
import { useCasesStore } from '@/stores/cases.store'
import { useServicesStore } from '@/stores/services.store'

const cases = useCasesStore()
const services = useServicesStore()
const latestCase = computed(() => cases.cases[0])

onMounted(() => {
  void cases.loadCases()
  void services.loadServices()
})
</script>

<template>
  <AppLayout>
    <section class="dashboard-hero">
      <div>
        <p class="eyebrow">Espacio personal</p>
        <h1>Orientación clara, en cada paso.</h1>
        <p>Consulta tu historial, encuentra información registrada y empieza una nueva conversación segura.</p>
      </div>
      <RouterLink class="app-button app-button--primary" to="/chat">
        <MessageCircleHeart :size="18" />
        Nueva orientación
      </RouterLink>
    </section>

    <div class="status-strip" aria-label="Resumen de tu actividad">
      <span><ShieldCheck :size="18" /> Conversaciones protegidas con Clerk</span>
      <span><Compass :size="18" /> {{ services.services.length }} servicios registrados</span>
      <span><ArrowUpRight :size="18" /> {{ cases.cases.length }} casos en tu historial</span>
    </div>

    <ErrorAlert v-if="cases.error" :message="cases.error" />
    <ErrorAlert v-if="services.error" :message="services.error" />

    <section class="dashboard-grid">
      <AppCard title="Última orientación" class="dashboard-card dashboard-card--accent">
        <CaseSummaryCard v-if="latestCase" :item="latestCase" />
        <div v-else class="card-empty">
          <p>Aún no tienes orientaciones registradas.</p>
          <RouterLink to="/chat">Comenzar ahora</RouterLink>
        </div>
      </AppCard>

      <AppCard title="Seguimientos" class="dashboard-card">
        <FollowupCard v-if="cases.followups[0]" :followup="cases.followups[0]" />
        <div v-else class="card-empty">
          <p>No tienes seguimientos pendientes.</p>
          <span>Cuando solicites revisión, aparecerá aquí.</span>
        </div>
      </AppCard>

      <AppCard title="Directorio" class="dashboard-card">
        <strong class="metric-value">{{ services.services.length }}</strong>
        <p>Opciones registradas para explorar en el directorio.</p>
        <RouterLink to="/services">Abrir directorio</RouterLink>
      </AppCard>
    </section>
  </AppLayout>
</template>
