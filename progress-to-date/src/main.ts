import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.config.globalProperties.$currentYear = new Date().getFullYear()
app.config.globalProperties.$currentTarget = 40
app.use(createPinia())
app.use(router)
app.mount('#app')
