import { storeToRefs } from 'pinia'
import { usePreferencesStore } from '@/stores/preferences.store'

export function useAccessibility() {
  const store = usePreferencesStore()
  const { fontScale, highContrast, speechEnabled, stepByStep } = storeToRefs(store)
  return {
    fontScale, highContrast, speechEnabled, stepByStep,
    setFontScale: store.setFontScale,
    toggleContrast: store.toggleContrast,
    loadPreferences: store.loadPreferences,
    savePreferences: store.savePreferences,
  }
}
