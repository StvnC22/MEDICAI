<script setup lang="ts">
import { ClipboardList, LayoutDashboard, MessageCircle, UserRound } from 'lucide-vue-next'
</script>

<template>
  <nav class="mobile-navigation" aria-label="Navegación móvil">
    <RouterLink to="/dashboard"><LayoutDashboard :size="18" /><span>Inicio</span></RouterLink>
    <RouterLink to="/chat"><MessageCircle :size="18" /><span>Orientación</span></RouterLink>
    <RouterLink to="/cases"><ClipboardList :size="18" /><span>Historial</span></RouterLink>
    <RouterLink to="/profile"><UserRound :size="18" /><span>Perfil</span></RouterLink>
  </nav>
</template>
