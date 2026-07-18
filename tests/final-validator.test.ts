import { describe, expect, it } from 'vitest'
import { validateFinalResponse } from '../api/_lib/safety/final-validator.js'
import type { AgentResponse } from '../api/_lib/schemas/agent-response.schema.js'
const base: AgentResponse = { reply: 'Puedes buscar atención general si lo necesitas. ¿En qué sector estás?', priorityExplanation: 'Orientación general.', nextQuestion: '¿En qué sector estás?', serviceIds: ['00000000-0000-4000-8000-000000000001'], sourceIds: [], requiresFollowup: false, followupType: null, followupDelayHours: null, showEmergencyBanner: false, showHumanReviewButton: false }
const options = { minimumPriority: 'PREVENTIVE' as const, finalPriority: 'ROUTINE' as const, allowedServiceIds: base.serviceIds, allowedSourceIds: [] }
describe('final validator', () => {
  it('rechaza diagnósticos afirmativos', () => expect(validateFinalResponse({ ...base, reply: 'Tienes un infarto.' }, options).valid).toBe(false))
  it('rechaza dosis', () => expect(validateFinalResponse({ ...base, reply: 'Toma 500 mg ahora.' }, options).violations).toContain('dosis'))
  it('rechaza suspender tratamientos', () => expect(validateFinalResponse({ ...base, reply: 'Suspende tu medicamento.' }, options).valid).toBe(false))
  it('rechaza identificadores no recuperados', () => expect(validateFinalResponse({ ...base, serviceIds: ['00000000-0000-4000-8000-000000000999'] }, options).valid).toBe(false))
  it('acepta una orientación segura y sustentada', () => expect(validateFinalResponse(base, options).valid).toBe(true))
})
