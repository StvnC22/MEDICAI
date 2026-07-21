<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import AppButton from '@/components/common/AppButton.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'
import PriorityBadge from '@/components/health/PriorityBadge.vue'
import FollowupCard from '@/components/health/FollowupCard.vue'
import { useCasesStore } from '@/stores/cases.store'

const store = useCasesStore()
const route = useRoute()

onMounted(() => void store.loadCase(route.params.id as string))
function requestReview() {
  if (store.activeCase) void store.requestReview(store.activeCase.id)
}
</script>

<template>
  <AppLayout>
    <ErrorAlert v-if="store.error" :message="store.error" />
    <section v-if="store.activeCase" class="detail-page">
      <p class="eyebrow">Detalle de orientación</p>
      <div class="detail-heading">
        <h1>{{ store.activeCase.reason }}</h1>
        <PriorityBadge :priority="store.activeCase.priority" />
      </div>
      <p>{{ store.activeCase.summary || 'No hay un resumen adicional para esta orientación.' }}</p>
      <div class="detail-grid">
        <div>
          <h2>Señales reportadas</h2>
          <p>{{ store.activeCase.warningSigns.length ? store.activeCase.warningSigns.join(', ') : 'No se registraron señales de alarma.' }}</p>
        </div>
        <div>
          <h2>Estado</h2>
          <p>{{ store.activeCase.status }}</p>
        </div>
      </div>
      <div v-if="store.followups.length" class="detail-followups">
        <h2>Seguimientos</h2>
        <FollowupCard v-for="followup in store.followups" :key="followup.id" :followup="followup" />
      </div>
      <AppButton :disabled="store.activeCase.requiresHumanReview" @click="requestReview">
        {{ store.activeCase.requiresHumanReview ? 'Revisión solicitada' : 'Solicitar revisión humana' }}
      </AppButton>
    </section>
    <p v-else-if="store.loading" class="loading-copy">Cargando orientación…</p>
  </AppLayout>
</template>
