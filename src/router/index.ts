import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { defineAsyncComponent } from 'vue'

const Home = defineAsyncComponent(() => import('../views/Home.vue'))
const BlogDetail = defineAsyncComponent(() => import('../views/BlogDetail.vue'))
const NotFound = defineAsyncComponent(() => import('../views/NotFound.vue'))

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: 'Home - Blog App' }
  },
  {
    path: '/blog/:id',
    name: 'BlogDetail',
    component: BlogDetail,
    meta: { title: 'Blog Post' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: { title: '404 - Not Found' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = (to.meta?.title as string) || 'Blog App'
  next()
})

export default router
