<script setup lang="ts">
import type { Priority } from '@/types'
import { PRIORITY_LABELS } from '@/lib/constants'
defineProps<{ priority: Priority }>()
</script>
<template><span class="priority-badge" :class="`priority-badge--${priority.toLowerCase()}`">{{ PRIORITY_LABELS[priority] }}</span></template>
