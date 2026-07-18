import { z } from 'zod'
export const prioritySchema = z.enum(['EMERGENCY', 'PRIORITY', 'ROUTINE', 'PREVENTIVE'])
export type Priority = z.infer<typeof prioritySchema>
export const triageSchema = z.object({ reportedAge: z.number().int().min(0).max(130).nullable(), reportedSymptoms: z.array(z.string()).max(12), symptomDuration: z.string().nullable(), relevantConditions: z.array(z.string()).max(8), pregnancyMentioned: z.boolean(), city: z.string().nullable(), sector: z.string().nullable(), accessibilityNeeds: z.array(z.string()).max(6), accessBarriers: z.array(z.string()).max(6), warningSigns: z.array(z.string()), priority: prioritySchema, priorityScore: z.number().int().min(0).max(100), missingInformation: z.array(z.string()).max(5), requiresHumanReview: z.boolean(), recommendedServiceType: z.string().nullable(), summary: z.string().max(500) })
export type Triage = z.infer<typeof triageSchema>
