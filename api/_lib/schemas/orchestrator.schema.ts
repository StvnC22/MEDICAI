import { z } from 'zod'
export const intentSchema = z.enum(['EMERGENCY', 'PRIORITY_CARE', 'SERVICE_SEARCH', 'PROCEDURE_GUIDANCE', 'PREVENTION', 'APPOINTMENT', 'FOLLOW_UP', 'ACCESSIBILITY_HELP', 'GENERAL_HEALTH', 'OTHER'])
export const orchestratorSchema = z.object({ intent: intentSchema, goal: z.string().max(280), requiredAgents: z.array(z.enum(['TRIAGE', 'SERVICES', 'PREVENTION'])).max(3), missingInformation: z.array(z.string()).max(5), needsServiceSearch: z.boolean(), needsApprovedContent: z.boolean(), needsImmediateAction: z.boolean() })
export type Orchestration = z.infer<typeof orchestratorSchema>
