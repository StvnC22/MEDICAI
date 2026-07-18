<script setup lang="ts">import { QUICK_PROMPTS } from '@/lib/constants'; defineEmits<{ select: [prompt: string] }>()</script>
<template><div class="quick-prompts"><button v-for="prompt in QUICK_PROMPTS" :key="prompt" @click="$emit('select', prompt)">{{ prompt }}</button></div></template>
