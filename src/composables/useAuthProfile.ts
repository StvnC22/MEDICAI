import { ref } from 'vue'
import { loadProfile } from '@/services/profile.service'
export function useAuthProfile() { const profile = ref<unknown>(null); const error = ref(''); async function refresh() { try { profile.value = await loadProfile() } catch (cause) { error.value = cause instanceof Error ? cause.message : 'No se pudo cargar el perfil.' } }; return { profile, error, refresh } }
