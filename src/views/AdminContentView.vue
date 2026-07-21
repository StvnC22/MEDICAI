<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import AppButton from '@/components/common/AppButton.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'
import { useAdminStore } from '@/stores/admin.store'

const store = useAdminStore()
const form = reactive({ title: '', topic: '', body: '', sourceUrl: '', isDemo: false })
onMounted(() => void store.loadDashboard())

async function createDraft() {
  await store.createContent({ ...form })
}
</script>

<template>
  <AdminLayout>
    <section class="page-heading"><div><p class="eyebrow">Información aprobada</p><h1>Gestión de contenidos</h1><p>Los borradores no se muestran al ciudadano hasta aprobarlos.</p></div></section>
    <ErrorAlert v-if="store.error" :message="store.error" />
    <p v-if="store.notice" class="success-message">{{ store.notice }}</p>
    <form class="admin-form" @submit.prevent="createDraft">
      <label>Título<input v-model="form.title" required /></label>
      <label>Tema<input v-model="form.topic" required /></label>
      <label>Fuente oficial<input v-model="form.sourceUrl" type="url" required /></label>
      <label class="admin-form__wide">Contenido<textarea v-model="form.body" minlength="10" required /></label>
      <label class="check-label"><input v-model="form.isDemo" type="checkbox" /> Información de demostración</label>
      <AppButton type="submit" :loading="store.loading">Guardar borrador</AppButton>
    </form>
    <ul class="content-list">
      <li v-for="item in store.content" :key="item.id">
        <div><strong>{{ item.title }}</strong><p>{{ item.topic }} · {{ item.status }}</p></div>
        <AppButton v-if="item.status !== 'APPROVED' || !item.active" variant="secondary" @click="store.approveContent(item.id)">Aprobar y activar</AppButton>
      </li>
    </ul>
  </AdminLayout>
</template>
