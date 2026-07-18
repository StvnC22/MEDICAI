import { defineStore } from 'pinia'

export const usePreferencesStore = defineStore('preferences', {
  state: () => ({ fontScale: 1, highContrast: false, speechEnabled: true, stepByStep: false }),
  actions: {
    apply() { document.documentElement.style.setProperty('--font-scale', String(this.fontScale)); document.documentElement.dataset.contrast = String(this.highContrast) },
    setFontScale(value: number) { this.fontScale = value; this.apply(); this.savePreferences() },
    toggleContrast() { this.highContrast = !this.highContrast; this.apply(); this.savePreferences() },
    async loadPreferences() { const saved = localStorage.getItem('medicai-preferences'); if (saved) Object.assign(this, JSON.parse(saved) as Partial<typeof this>); this.apply() },
    async savePreferences() { localStorage.setItem('medicai-preferences', JSON.stringify({ fontScale: this.fontScale, highContrast: this.highContrast, speechEnabled: this.speechEnabled, stepByStep: this.stepByStep })) },
  },
})
