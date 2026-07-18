<script setup lang="ts">
import { useAccessibility } from '@/composables/useAccessibility'
const { fontScale, highContrast, setFontScale, toggleContrast } = useAccessibility()
</script>
<template><div class="accessibility-toolbar" aria-label="Opciones de accesibilidad"><button aria-label="Reducir tamaño de texto" @click="setFontScale(Math.max(0.9, fontScale - 0.1))">A−</button><button aria-label="Aumentar tamaño de texto" @click="setFontScale(Math.min(1.35, fontScale + 0.1))">A+</button><button :aria-pressed="highContrast" @click="toggleContrast">Contraste</button></div></template>
