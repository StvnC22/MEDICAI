<script setup lang="ts">defineProps<{ message: string }>()</script>
<template><div class="error-alert" role="alert"><strong>No pudimos completar esta acción.</strong><span>{{ message }}</span><slot /></div></template>
