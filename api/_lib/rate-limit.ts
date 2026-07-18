import { ApiError } from './errors.js'
const attempts = new Map<string, number[]>()
export function enforceRateLimit(key: string, limit = 12, windowMs = 60_000) { const now = Date.now(); const recent = (attempts.get(key) ?? []).filter((time) => time > now - windowMs); if (recent.length >= limit) throw new ApiError('RATE_LIMITED', 'Espera un momento antes de enviar otra solicitud.', 429); recent.push(now); attempts.set(key, recent) }
