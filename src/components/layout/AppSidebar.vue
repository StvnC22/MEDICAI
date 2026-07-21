<script setup lang="ts">
import { Building2, ClipboardList, LayoutDashboard, MessageCircle, UserRound } from 'lucide-vue-next'

const links = [
  { to: '/dashboard', label: 'Inicio', icon: LayoutDashboard },
  { to: '/chat', label: 'Orientación', icon: MessageCircle },
  { to: '/cases', label: 'Mis orientaciones', icon: ClipboardList },
  { to: '/services', label: 'Servicios', icon: Building2 },
  { to: '/profile', label: 'Perfil', icon: UserRound },
]
</script>

<template>
  <nav class="app-sidebar" aria-label="Navegación principal">
    <p class="sidebar-label">Navegación</p>
    <RouterLink v-for="link in links" :key="link.to" :to="link.to">
      <component :is="link.icon" :size="19" />
      {{ link.label }}
    </RouterLink>
    <div class="sidebar-safety">
      <strong>Orientación, no diagnóstico</strong>
      <span>Si hay un riesgo inmediato, contacta al servicio de emergencias local.</span>
    </div>
  </nav>
</template>
