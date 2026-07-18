<script setup lang="ts">
import { Menu, Stethoscope } from 'lucide-vue-next'
import AccessibilityToolbar from '@/components/health/AccessibilityToolbar.vue'
defineEmits<{ toggleMenu: [] }>()
</script>
<template><header class="app-header"><RouterLink to="/dashboard" class="brand"><Stethoscope :size="25" /><span>Medic<span>AI</span></span></RouterLink><AccessibilityToolbar /><button class="mobile-menu" aria-label="Abrir menú" @click="$emit('toggleMenu')"><Menu /></button></header></template>
