<script setup lang="ts">
import type { Source } from '@/types'
defineProps<{ source: Source }>()
</script>

<template>
  <a v-if="source.url" class="source-card" :href="source.url" target="_blank" rel="noreferrer">
    Fuente: {{ source.title }}<span v-if="source.isDemo"> · demostración</span>
  </a>
  <span v-else class="source-card">Fuente: {{ source.title }}<span v-if="source.isDemo"> · demostración</span></span>
</template>
