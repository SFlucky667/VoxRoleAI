import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            redirect: '/login'
        },
        {
            path: '/login',
            name: 'login',
            component: () => import('@views/LoginView.vue')
        },
        {
            path: '/dashboard',
            name: 'dashboard',
            component: () => import('@views/DashboardView.vue'),
            meta: { requiresAuth: true }
        }
    ]
})

// 简单的登录守卫：无 token 则跳登录
router.beforeEach((to) => {
    const store = useUserStore()
    const token = store.token || localStorage.getItem('token')
    if (to.meta && (to.meta as any).requiresAuth && !token) {
        return { path: '/login' }
    }
    if (to.path === '/login' && token) {
        return { path: '/dashboard' }
    }
})

export default router