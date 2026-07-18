import { agentResponseSchema, type AgentResponse } from '../schemas/agent-response.schema.js'
import type { SafetyResult } from '../safety/safety-gate.js'
import type { Triage } from '../schemas/triage.schema.js'
import type { ServiceRecord } from '../health/service-search.js'
import type { ContentRecord } from '../health/content-search.js'
import { runStructured } from './openai-client.js'
import { SAFETY_RULES, SPANISH_STYLE } from './prompts.js'
import { emergencyTemplate } from '../safety/emergency-template.js'

export async function createCitizenResponse(message: string, safety: SafetyResult, triage: Triage, services: ServiceRecord[], content: ContentRecord[]): Promise<AgentResponse> {
  const emergency = triage.priority === 'EMERGENCY'
  const fallback: AgentResponse = { reply: emergency ? emergencyTemplate() : 'Puedo darte orientación general para acceder a servicios. Esta información no reemplaza la evaluación de un profesional. ¿En qué ciudad o sector necesitas orientación?', priorityExplanation: emergency ? 'Se detectaron señales que requieren atención inmediata.' : 'La información compartida no indica una emergencia automática; si aparece una señal de alarma, busca atención inmediata.', nextQuestion: emergency ? '¿Estás acompañado?' : '¿En qué ciudad o sector necesitas orientación?', serviceIds: services.map((service) => service.id), sourceIds: content.map((item) => item.id), requiresFollowup: emergency, followupType: emergency ? 'human_review' : null, followupDelayHours: emergency ? 1 : null, showEmergencyBanner: emergency, showHumanReviewButton: emergency || triage.requiresHumanReview }
  const context = JSON.stringify({ message, safety, triage, services, approvedContent: content })
  return (await runStructured(agentResponseSchema, 'medicai_citizen_response', `${SAFETY_RULES}\n${SPANISH_STYLE}\nUsa únicamente los servicios y contenidos proporcionados. En emergencia, acción inmediata primero.`, context, fallback)).value
}
