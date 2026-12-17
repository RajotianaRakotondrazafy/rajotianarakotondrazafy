import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/HomePage.vue'

// Site sur une seule page : les anciennes routes renvoient vers la section correspondante.
const routes = [
  { path: '/', component: Home, name: 'Home' },
  { path: '/about', redirect: { path: '/', hash: '#profil' } },
  { path: '/projects', redirect: { path: '/', hash: '#projets' } },
  { path: '/contact', redirect: { path: '/', hash: '#contact' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
})

export default router
