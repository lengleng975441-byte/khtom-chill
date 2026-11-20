import { createApp } from 'vue'
import { createBootstrap } from 'bootstrap-vue-next'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue-next/dist/bootstrap-vue-next.css'
import App from './App.vue'
import './style.css' // loaded last so brand overrides win over Bootstrap defaults

createApp(App).use(createBootstrap()).mount('#app')
