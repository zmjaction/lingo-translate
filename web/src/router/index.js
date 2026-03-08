import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Translate from '../views/Translate.vue'
import Extension from '../views/Extension.vue'
import Docs from '../views/Docs.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/translate', name: 'Translate', component: Translate },
  { path: '/extension', name: 'Extension', component: Extension },
  { path: '/docs', name: 'Docs', component: Docs }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
