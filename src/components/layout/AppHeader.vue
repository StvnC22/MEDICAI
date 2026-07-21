<script setup lang="ts">
import { Menu, Sparkles, Stethoscope } from 'lucide-vue-next'
import { UserButton as ClerkUserButton } from '@clerk/vue'
import AccessibilityToolbar from '@/components/health/AccessibilityToolbar.vue'
import { hasClerkConfiguration } from '@/lib/clerk'

defineEmits<{ toggleMenu: [] }>()
</script>

<template>
  <header class="app-header">
    <RouterLink to="/dashboard" class="brand">
      <span class="brand-mark"><Stethoscope :size="20" /></span>
      <span>Medic<span>AI</span></span>
    </RouterLink>
    <div class="app-header__tools">
      <span class="header-status"><Sparkles :size="15" /> Orientación segura</span>
      <AccessibilityToolbar />
      <ClerkUserButton v-if="hasClerkConfiguration" />
      <button class="mobile-menu" aria-label="Abrir menú" @click="$emit('toggleMenu')"><Menu /></button>
    </div>
  </header>
</template>
