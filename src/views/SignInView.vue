<script setup lang="ts">
import { SignIn } from '@clerk/vue'
import { ShieldCheck } from 'lucide-vue-next'
import { hasClerkConfiguration } from '@/lib/clerk'
import AppCard from '@/components/common/AppCard.vue'
</script>

<template>
  <main class="auth-page">
    <section class="auth-intro">
      <span class="brand-mark"><ShieldCheck :size="21" /></span>
      <p class="eyebrow">Acceso protegido</p>
      <h1>Continúa de forma segura.</h1>
      <p>Tu cuenta protege el historial y las preferencias que decides guardar en MedicAI.</p>
    </section>
    <AppCard class="auth-card" title="Ingresar a MedicAI">
      <SignIn v-if="hasClerkConfiguration" routing="path" path="/sign-in" sign-up-url="/sign-up" />
      <p v-else>Falta la configuración pública de Clerk. Agrega <code>VITE_CLERK_PUBLISHABLE_KEY</code> y recarga la aplicación.</p>
    </AppCard>
  </main>
</template>
