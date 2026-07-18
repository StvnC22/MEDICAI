<script setup lang="ts">
defineProps<{ open: boolean; title: string }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <Teleport to="body"><div v-if="open" class="modal-backdrop" @click.self="$emit('close')"><section class="modal" role="dialog" aria-modal="true" :aria-label="title"><div class="modal__heading"><h2>{{ title }}</h2><button aria-label="Cerrar" @click="$emit('close')">×</button></div><slot /></section></div></Teleport>
</template>
