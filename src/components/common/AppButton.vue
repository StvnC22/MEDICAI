<script setup lang="ts">
defineProps<{ variant?: 'primary' | 'secondary' | 'danger' | 'ghost'; loading?: boolean; type?: 'button' | 'submit' }>()
</script>

<template>
  <button :type="type ?? 'button'" class="app-button" :class="`app-button--${variant ?? 'primary'}`" :disabled="loading">
    <span v-if="loading" class="button-loader" aria-hidden="true" />
    <slot />
  </button>
</template>
