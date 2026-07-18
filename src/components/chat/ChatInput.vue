<script setup lang="ts">
import { ref } from 'vue'; import AppButton from '@/components/common/AppButton.vue'
const text = ref(''); const props = defineProps<{ loading?: boolean }>(); const emit = defineEmits<{ send: [message: string] }>()
function submit() { const message = text.value.trim(); if (!message || props.loading) return; emit('send', message); text.value = '' }
</script>
<template><form class="chat-input" @submit.prevent="submit"><label for="chat-message">Cuéntanos qué necesitas</label><textarea id="chat-message" v-model="text" maxlength="1500" placeholder="Por ejemplo: necesito orientación para un adulto mayor" /><AppButton type="submit" :loading="loading">Enviar</AppButton></form></template>
