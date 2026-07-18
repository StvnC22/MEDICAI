import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import { hasClerkConfiguration } from '@/lib/clerk'
export function requireAuth(to: RouteLocationNormalized, _from: RouteLocationNormalized, next: NavigationGuardNext) { if (!to.meta.requiresAuth) return next(); const clerk = (window as Window & { Clerk?: { user?: unknown } }).Clerk; if (!hasClerkConfiguration || clerk?.user) return next(); return next({ name: 'sign-in', query: { redirect: to.fullPath } }) }
