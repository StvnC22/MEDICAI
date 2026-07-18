type ClerkSession = { getToken: () => Promise<string | null> }
type ClerkBrowser = { session?: ClerkSession }

async function authHeaders(): Promise<HeadersInit> {
  const token = await (window as Window & { Clerk?: ClerkBrowser }).Clerk?.session?.getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(await authHeaders()), ...options.headers },
  })
  const body = await response.json().catch(() => ({})) as { error?: { message?: string } } & T
  if (!response.ok) throw new Error(body.error?.message ?? 'No pudimos completar la solicitud.')
  return body
}
