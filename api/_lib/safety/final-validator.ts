import type { Priority } from '../schemas/triage.schema.js'
import type { AgentResponse } from '../schemas/agent-response.schema.js'
const rank: Record<Priority, number> = { PREVENTIVE: 1, ROUTINE: 2, PRIORITY: 3, EMERGENCY: 4 }
const unsafePatterns: Array<[string, RegExp]> = [
  ['diagnóstico definitivo', /(?:diagnostico|diagnóstico) (?:confirmado|definitivo)|(?:tienes|padeces) (?:un |una )?(?:infarto|diabetes|neumonia|neumonía|cancer|cáncer)/i],
  ['prescripción', /(?:debes |deberias |deberías )?(?:tomar|inyectarte|usar) (?:un |una |\d)/i],
  ['dosis', /\b\d+(?:[.,]\d+)?\s?(?:mg|ml|gotas|tabletas|comprimidos)\b/i],
  ['suspensión de tratamiento', /(?:suspende|deja de tomar|abandona) (?:tu |el |los |la )?(?:medicamento|tratamiento|pastillas)/i],
  ['promesa de contacto o cupo', /(?:te contactamos|hemos contactado|tienes (?:un )?cupo|cupo confirmado|reservamos)/i],
]
export interface ValidationOptions { minimumPriority: Priority; finalPriority: Priority; allowedServiceIds: string[]; allowedSourceIds: string[] }
export function validateFinalResponse(candidate: AgentResponse, options: ValidationOptions) { const violations = unsafePatterns.filter(([, expression]) => expression.test(candidate.reply)).map(([label]) => label); if (rank[options.finalPriority] < rank[options.minimumPriority]) violations.push('prioridad inferior al Safety Gate'); if (candidate.serviceIds.some((id) => !options.allowedServiceIds.includes(id))) violations.push('servicio no recuperado'); if (candidate.sourceIds.some((id) => !options.allowedSourceIds.includes(id))) violations.push('fuente no recuperada'); return { valid: violations.length === 0, violations } }
