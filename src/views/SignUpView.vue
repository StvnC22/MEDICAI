<script setup lang="ts">
import { SignUp } from '@clerk/vue'
import { Sparkles } from 'lucide-vue-next'
import { hasClerkConfiguration } from '@/lib/clerk'
import AppCard from '@/components/common/AppCard.vue'
</script>

<template>
  <main class="auth-page">
    <section class="auth-intro">
      <span class="brand-mark"><Sparkles :size="21" /></span>
      <p class="eyebrow">Primer paso</p>
      <h1>Crea tu espacio personal.</h1>
      <p>El registro se gestiona con Clerk. MedicAI solo solicita la información necesaria para orientar.</p>
    </section>
    <AppCard class="auth-card" title="Crear cuenta">
      <SignUp v-if="hasClerkConfiguration" routing="path" path="/sign-up" sign-in-url="/sign-in" />
      <p v-else>Falta la configuración pública de Clerk. Agrega <code>VITE_CLERK_PUBLISHABLE_KEY</code> y recarga la aplicación.</p>
    </AppCard>
  </main>
</template>
