import type { Priority } from '../schemas/triage.schema.js'

export interface SafetyResult { warningSigns: string[]; minimumPriority: Priority; requiresHumanReview: boolean }
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()
const patterns: Array<[string, RegExp, RegExp?]> = [
  ['Dificultad respiratoria', /(?:dificultad (?:para )?respirar|no puedo respirar|me falta el aire|ahogo)/, /(?:sin|no tengo) (?:dificultad (?:para )?respirar|falta de aire)/],
  ['Dolor fuerte en el pecho', /(?:dolor (?:muy |fuerte |intenso )?(?:en )?el pecho|pecho (?:muy )?apretado)/],
  ['Pérdida de conciencia', /(?:perdio el conocimiento|desmayad[oa]|inconsciente)/],
  ['Convulsiones', /(?:convulsion(?:es|o)?|ataque convulsivo)/],
  ['Sangrado abundante', /(?:sangrado abundante|hemorragia|sangra mucho)/],
  ['Persona que no responde', /(?:no responde|no reacciona)/],
  ['Riesgo inmediato de autolesión', /(?:quiero matarme|me voy a (?:matar|hacer dano)|suicid(?:arme|io)|autolesionarme)/],
  ['Signos neurológicos graves descritos', /(?:cara desviada|debilidad (?:en )?un lado|no puedo hablar|habla arrastrada)/],
]
export function runSafetyGate(message: string): SafetyResult { const normalized = normalize(message); const warningSigns = patterns.filter(([, match, negate]) => match.test(normalized) && !(negate?.test(normalized))).map(([label]) => label); return { warningSigns, minimumPriority: warningSigns.length ? 'EMERGENCY' : 'PREVENTIVE', requiresHumanReview: warningSigns.length > 0 } }
