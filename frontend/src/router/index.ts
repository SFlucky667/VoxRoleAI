import { createRouter, createWebHistory } from 'vue-router'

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
        },
        
        {
            path: '/Home',
            name: 'Home',
            component: () => import('@views/HomeView.vue'),
            meta: { requiresAuth: true }
        },
        {
            path: '/custom',
            name: 'custom',
            component: () => import('@/views/CustomAI.vue'),
            meta: { requiresAuth: true }
        },
        {
            path: '/create',
            name: 'create',
            component: () => import('@/views/CreateView.vue'),

        }
    ]
})


export default router
























