type ClerkSession = { getToken: () => Promise<string | null> }
type ClerkBrowser = { loaded?: boolean; session?: ClerkSession }

const localFunctionHint = 'El servidor de funciones no está activo. Para desarrollo local, ejecuta npm run dev:functions.'

async function authHeaders(): Promise<HeadersInit> {
  const clerk = (window as Window & { Clerk?: ClerkBrowser }).Clerk
  const token = await clerk?.session?.getToken()
  if (!token) throw new Error('Tu sesión no está disponible. Inicia sesión nuevamente para continuar.')
  return { Authorization: `Bearer ${token}` }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(await authHeaders()),
      ...options.headers,
    },
  })

  const contentType = response.headers.get('content-type') ?? ''
  const body = contentType.includes('application/json')
    ? await response.json().catch(() => ({})) as { error?: { message?: string } } & T
    : null

  if (!response.ok) {
    throw new Error(body?.error?.message ?? 'No pudimos completar la solicitud.')
  }
  if (!body) {
    throw new Error(import.meta.env.DEV ? localFunctionHint : 'El servicio no respondió correctamente. Inténtalo nuevamente.')
  }
  return body
}
