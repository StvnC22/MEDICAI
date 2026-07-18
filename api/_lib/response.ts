import type { VercelResponse } from '@vercel/node'
import { ApiError } from './errors.js'
export function json(response: VercelResponse, status: number, payload: unknown) { return response.status(status).json(payload) }
export function handleError(response: VercelResponse, error: unknown) { const apiError = error instanceof ApiError ? error : new ApiError('INTERNAL_ERROR', 'No pudimos completar esta solicitud. Inténtalo nuevamente.', 500); return json(response, apiError.status, { error: { code: apiError.code, message: apiError.message } }) }
