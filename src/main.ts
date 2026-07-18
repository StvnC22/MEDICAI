import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { clerkPlugin } from '@clerk/vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { clerkPublishableKey } from './lib/clerk'

const app = createApp(App)
app.use(createPinia())
app.use(router)
if (clerkPublishableKey) app.use(clerkPlugin, { publishableKey: clerkPublishableKey })
app.mount('#app')
