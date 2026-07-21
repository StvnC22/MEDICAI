<script setup lang="ts">
import { Building2, ClipboardList, HeartHandshake, MessageCircleHeart, ShieldCheck, UserRound } from 'lucide-vue-next'

const primaryLinks = [
  { to: '/chat', label: 'Orientación', description: 'Inicia una conversación', icon: MessageCircleHeart },
  { to: '/cases', label: 'Mi historial', description: 'Consultas anteriores', icon: ClipboardList },
]

const secondaryLinks = [
  { to: '/services', label: 'Servicios', description: 'Directorio informativo', icon: Building2 },
  { to: '/profile', label: 'Mi perfil', description: 'Preferencias de uso', icon: UserRound },
]
</script>

<template>
  <aside class="app-sidebar">
    <div class="sidebar-intro">
      <span class="sidebar-intro__icon"><HeartHandshake :size="18" /></span>
      <div>
        <strong>Tu espacio</strong>
        <p>Información y orientación a tu ritmo.</p>
      </div>
    </div>

    <nav class="sidebar-navigation" aria-label="Navegación principal">
      <div class="sidebar-section">
        <p class="sidebar-label">Explorar</p>
        <RouterLink v-for="link in primaryLinks" :key="link.to" :to="link.to" class="sidebar-link">
          <span class="sidebar-link__icon"><component :is="link.icon" :size="18" /></span>
          <span><strong>{{ link.label }}</strong><small>{{ link.description }}</small></span>
        </RouterLink>
      </div>

      <div class="sidebar-section">
        <p class="sidebar-label">Tu cuenta</p>
        <RouterLink v-for="link in secondaryLinks" :key="link.to" :to="link.to" class="sidebar-link">
          <span class="sidebar-link__icon"><component :is="link.icon" :size="18" /></span>
          <span><strong>{{ link.label }}</strong><small>{{ link.description }}</small></span>
        </RouterLink>
      </div>
    </nav>

    <div class="sidebar-safety">
      <ShieldCheck :size="17" />
      <div>
        <strong>Orientación, no diagnóstico</strong>
        <span>Ante un riesgo inmediato, contacta al servicio local de emergencias.</span>
      </div>
    </div>
  </aside>
</template>
