import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { clerkPlugin } from '@clerk/vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { clerkPublishableKey } from './lib/clerk'
import { usePreferencesStore } from './stores/preferences.store'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
if (clerkPublishableKey) app.use(clerkPlugin, { publishableKey: clerkPublishableKey })

void usePreferencesStore(pinia).loadPreferences()
app.mount('#app')
