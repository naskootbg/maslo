import { createApp } from "vue"
import { createPinia } from "pinia"
import { createHead } from "@vueuse/head"

import App from "./App.vue"
import router from "./config/router"
import '@fortawesome/fontawesome-free/css/all.min.css'

const app = createApp(App)

// 1️⃣ Head plugin
const head = createHead()
app.use(head)

// 2️⃣ Pinia store
const pinia = createPinia()
app.use(pinia)

// 3️⃣ Router
app.use(router)

app.mount("#app")
