export class ApiError extends Error { constructor(public code: string, message: string, public status = 500) { super(message) } }
export const unauthenticated = () => new ApiError('UNAUTHENTICATED', 'Inicia sesión para continuar.', 401)
