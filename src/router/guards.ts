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
  const needsClerk = to.meta.requiresAuth || to.name === 'sign-in' || to.name === 'sign-up'
  const clerk = needsClerk && hasClerkConfiguration ? await waitForClerk() : undefined
  const signedIn = Boolean(clerk?.user)

  if ((to.name === 'sign-in' || to.name === 'sign-up') && signedIn) {
    return { name: 'dashboard' }
  }

  if (!to.meta.requiresAuth) return true
  if (!hasClerkConfiguration) return { name: 'sign-in', query: { redirect: to.fullPath } }

  return signedIn ? true : { name: 'sign-in', query: { redirect: to.fullPath } }
}
