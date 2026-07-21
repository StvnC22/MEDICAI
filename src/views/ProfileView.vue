<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import AppButton from '@/components/common/AppButton.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'
import { loadProfile, saveProfile } from '@/services/profile.service'
import { usePreferencesStore } from '@/stores/preferences.store'
import type { ProfileRow } from '@/types'

const preferences = usePreferencesStore()
const profile = reactive({
  displayName: '',
  phone: '',
  city: 'Manta',
  sector: '',
  fontScale: 1,
  highContrast: false,
  speechEnabled: true,
})
const loading = ref(false)
const saving = ref(false)
const saved = ref(false)
const error = ref('')

onMounted(async () => {
  loading.value = true
  try {
    const savedProfile = await loadProfile() as ProfileRow
    profile.displayName = savedProfile.display_name ?? ''
    profile.phone = savedProfile.phone ?? ''
    profile.city = savedProfile.city ?? 'Manta'
    profile.sector = savedProfile.sector ?? ''
    profile.fontScale = savedProfile.font_scale ?? 1
    profile.highContrast = savedProfile.high_contrast ?? false
    profile.speechEnabled = savedProfile.speech_enabled ?? true
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'No se pudo cargar tu perfil.'
  } finally {
    loading.value = false
  }
})

async function save() {
  saving.value = true
  saved.value = false
  error.value = ''
  try {
    await saveProfile(profile)
    preferences.fontScale = profile.fontScale
    preferences.highContrast = profile.highContrast
    preferences.speechEnabled = profile.speechEnabled
    preferences.apply()
    await preferences.savePreferences()
    saved.value = true
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'No se pudieron guardar tus preferencias.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <AppLayout>
    <section class="page-heading">
      <div>
        <p class="eyebrow">Preferencias</p>
        <h1>Mi perfil</h1>
        <p>Guarda solo la información necesaria para personalizar la experiencia.</p>
      </div>
    </section>
    <ErrorAlert v-if="error" :message="error" />
    <form v-if="!loading" class="profile-form" @submit.prevent="save">
      <fieldset>
        <legend>Información de orientación</legend>
        <label>Nombre<input v-model="profile.displayName" autocomplete="name" /></label>
        <label>Teléfono (opcional)<input v-model="profile.phone" autocomplete="tel" /></label>
        <label>Ciudad<input v-model="profile.city" /></label>
        <label>Sector<input v-model="profile.sector" /></label>
      </fieldset>
      <fieldset>
        <legend>Accesibilidad</legend>
        <label>Escala de texto
          <input v-model.number="profile.fontScale" type="range" min="0.9" max="1.35" step="0.05" />
          <span>{{ Math.round(profile.fontScale * 100) }}%</span>
        </label>
        <label class="check-label"><input v-model="profile.highContrast" type="checkbox" /> Contraste alto</label>
        <label class="check-label"><input v-model="profile.speechEnabled" type="checkbox" /> Habilitar lectura en voz alta</label>
      </fieldset>
      <AppButton type="submit" :loading="saving">Guardar preferencias</AppButton>
      <p v-if="saved" class="success-message">Preferencias guardadas de forma segura.</p>
    </form>
    <p v-else class="loading-copy">Cargando tus preferencias…</p>
  </AppLayout>
</template>
