<script setup lang="ts">
defineProps<{ title?: string; muted?: boolean }>()
</script>

<template><section class="app-card" :class="{ 'app-card--muted': muted }"><h2 v-if="title">{{ title }}</h2><slot /></section></template>
