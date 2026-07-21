import type { RouteLocationNormalized } from 'vue-router'
import { hasClerkConfiguration } from '@/lib/clerk'

type ClerkBrowser = { loaded?: boolean; user?: unknown }

async function waitForClerk(): Promise<ClerkBrowser | undefined> {
  const deadline = Date.now() + 8_000

  return new Promise((resolve) => {
    const check = () => {
      const clerk = (window as Window & { Clerk?: ClerkBrowser }).Clerk
      if (clerk?.loaded) return resolve(clerk)
      if (Date.now() >= deadline) return resolve(undefined)
      window.setTimeout(check, 50)
    }
    check()
  })
}

export async function requireAuth(to: RouteLocationNormalized) {
  if (!to.meta.requiresAuth) return true
  if (!hasClerkConfiguration) return { name: 'sign-in', query: { redirect: to.fullPath } }

  const clerk = await waitForClerk()
  return clerk?.user ? true : { name: 'sign-in', query: { redirect: to.fullPath } }
}
