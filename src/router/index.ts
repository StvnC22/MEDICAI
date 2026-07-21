import { createRouter, createWebHistory } from 'vue-router'
import { requireAuth } from './guards'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'landing', component: () => import('@/views/LandingView.vue') },
    { path: '/sign-in', name: 'sign-in', component: () => import('@/views/SignInView.vue') },
    { path: '/sign-up', name: 'sign-up', component: () => import('@/views/SignUpView.vue') },
    { path: '/dashboard', name: 'dashboard', redirect: { name: 'chat' }, meta: { requiresAuth: true } },
    { path: '/chat', name: 'chat', component: () => import('@/views/ChatView.vue'), meta: { requiresAuth: true } },
    { path: '/cases', name: 'cases', component: () => import('@/views/CasesView.vue'), meta: { requiresAuth: true } },
    { path: '/cases/:id', name: 'case-detail', component: () => import('@/views/CaseDetailView.vue'), meta: { requiresAuth: true } },
    { path: '/services', name: 'services', component: () => import('@/views/ServicesView.vue'), meta: { requiresAuth: true } },
    { path: '/profile', name: 'profile', component: () => import('@/views/ProfileView.vue'), meta: { requiresAuth: true } },
    { path: '/admin', name: 'admin', component: () => import('@/views/AdminDashboardView.vue'), meta: { requiresAuth: true, requiresRole: 'ADMIN' } },
    { path: '/admin/services', name: 'admin-services', component: () => import('@/views/AdminServicesView.vue'), meta: { requiresAuth: true, requiresRole: 'ADMIN' } },
    { path: '/admin/content', name: 'admin-content', component: () => import('@/views/AdminContentView.vue'), meta: { requiresAuth: true, requiresRole: 'ADMIN' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') },
  ],
})

router.beforeEach(requireAuth)

export default router
