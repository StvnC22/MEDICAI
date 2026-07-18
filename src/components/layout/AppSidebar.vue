<script setup lang="ts">
import { LayoutDashboard, MessageCircle, ClipboardList, Building2, UserRound, ShieldCheck } from 'lucide-vue-next'
const links = [{ to: '/dashboard', label: 'Inicio', icon: LayoutDashboard }, { to: '/chat', label: 'Orientación', icon: MessageCircle }, { to: '/cases', label: 'Mis casos', icon: ClipboardList }, { to: '/services', label: 'Servicios', icon: Building2 }, { to: '/profile', label: 'Perfil', icon: UserRound }]
</script>
<template><nav class="app-sidebar" aria-label="Navegación principal"><RouterLink v-for="link in links" :key="link.to" :to="link.to"><component :is="link.icon" :size="19" />{{ link.label }}</RouterLink><RouterLink to="/admin"><ShieldCheck :size="19" />Administración</RouterLink><small>MedicAI orienta; no diagnostica ni reemplaza la atención profesional.</small></nav></template>
