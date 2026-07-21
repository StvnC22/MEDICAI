<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import MobileNavigation from '@/components/layout/MobileNavigation.vue'

const menuOpen = ref(false)
</script>

<template>
  <div class="app-shell">
    <AppHeader @toggle-menu="menuOpen = !menuOpen" />
    <AppSidebar :class="{ 'is-open': menuOpen }" @click="menuOpen = false" />
    <main class="app-main"><slot /></main>
    <MobileNavigation />
  </div>
</template>
