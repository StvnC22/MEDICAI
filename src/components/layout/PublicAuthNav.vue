<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuth, useClerk } from '@clerk/vue'
import AppButton from '@/components/common/AppButton.vue'
import { hasClerkConfiguration } from '@/lib/clerk'

const router = useRouter()
const clerk = useClerk()
const { isLoaded, isSignedIn } = useAuth()

async function cerrarSesion() {
  await clerk.value?.signOut()
  await router.push({ name: 'landing' })
}
</script>

<template>
  <div v-if="!hasClerkConfiguration" class="public-auth-nav">
    <RouterLink class="text-button" to="/sign-in">Ingresar</RouterLink>
    <RouterLink to="/sign-up"><AppButton>Crear cuenta</AppButton></RouterLink>
  </div>
  <div v-else-if="isLoaded && !isSignedIn" class="public-auth-nav">
    <RouterLink class="text-button" to="/sign-in">Ingresar</RouterLink>
    <RouterLink to="/sign-up"><AppButton>Crear cuenta</AppButton></RouterLink>
  </div>
  <div v-else-if="isLoaded && isSignedIn" class="public-auth-nav">
    <AppButton variant="secondary" type="button" @click="cerrarSesion">Cerrar sesión</AppButton>
  </div>
</template>
