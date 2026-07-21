<script setup lang="ts">
import { onMounted } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import CaseSummaryCard from '@/components/health/CaseSummaryCard.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'
import { useCasesStore } from '@/stores/cases.store'

const store = useCasesStore()
onMounted(() => void store.loadCases())
</script>

<template>
  <AppLayout>
    <section class="page-heading">
      <div>
        <p class="eyebrow">Historial</p>
        <h1>Mis orientaciones</h1>
        <p>Consulta la prioridad y el estado registrados para cada solicitud.</p>
      </div>
      <RouterLink class="app-button app-button--secondary" to="/chat">Nueva orientación</RouterLink>
    </section>
    <ErrorAlert v-if="store.error" :message="store.error" />
    <div v-if="store.cases.length" class="case-list">
      <RouterLink v-for="item in store.cases" :key="item.id" :to="`/cases/${item.id}`">
        <CaseSummaryCard :item="item" />
      </RouterLink>
    </div>
    <EmptyState v-else-if="!store.loading && !store.error" title="Aún no tienes orientaciones" detail="Cuando solicites orientación, verás el resumen aquí.">
      <RouterLink class="text-button" to="/chat">Iniciar una orientación</RouterLink>
    </EmptyState>
  </AppLayout>
</template>
