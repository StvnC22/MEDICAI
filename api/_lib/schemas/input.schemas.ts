import { z } from 'zod'
export const chatInputSchema = z.object({ conversationId: z.string().uuid().optional(), message: z.string().trim().min(2).max(1500), locale: z.literal('es-EC').default('es-EC') })
export const reviewRequestSchema = z.object({ caseId: z.string().uuid() })
export const profilePatchSchema = z.object({ displayName: z.string().trim().max(120).optional(), phone: z.string().trim().max(40).optional(), city: z.string().trim().max(80).optional(), sector: z.string().trim().max(80).optional(), fontScale: z.number().min(.9).max(1.35).optional(), highContrast: z.boolean().optional(), speechEnabled: z.boolean().optional() })
