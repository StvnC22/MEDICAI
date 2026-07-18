import { describe, expect, it } from 'vitest'
import { triageSchema } from '../api/_lib/schemas/triage.schema.js'
import { agentResponseSchema } from '../api/_lib/schemas/agent-response.schema.js'
describe('agent schemas', () => {
  it('acepta prioridades y score válidos', () => expect(triageSchema.safeParse({ reportedAge: null, reportedSymptoms: [], symptomDuration: null, relevantConditions: [], pregnancyMentioned: false, city: null, sector: null, accessibilityNeeds: [], accessBarriers: [], warningSigns: [], priority: 'ROUTINE', priorityScore: 55, missingInformation: [], requiresHumanReview: false, recommendedServiceType: null, summary: 'Resumen seguro.' }).success).toBe(true))
  it('rechaza score fuera de rango', () => expect(triageSchema.safeParse({ priority: 'ROUTINE', priorityScore: 101 }).success).toBe(false))
  it('requiere los campos de respuesta al ciudadano', () => expect(agentResponseSchema.safeParse({ reply: 'Hola' }).success).toBe(false))
})
