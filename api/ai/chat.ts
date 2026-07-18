import type { VercelRequest, VercelResponse } from '@vercel/node'
import { chatInputSchema } from '../_lib/schemas/input.schemas.js'
import { requireUser } from '../_lib/auth.js'
import { enforceRateLimit } from '../_lib/rate-limit.js'
import { runSafetyGate } from '../_lib/safety/safety-gate.js'
import { emergencyTemplate } from '../_lib/safety/emergency-template.js'
import { orchestrate } from '../_lib/agents/orchestrator.js'
import { triage } from '../_lib/agents/triage.js'
import { findServices } from '../_lib/agents/services-agent.js'
import { findApprovedContent } from '../_lib/agents/prevention-agent.js'
import { createCitizenResponse } from '../_lib/agents/response-agent.js'
import { validateFinalResponse } from '../_lib/safety/final-validator.js'
import { saveCase } from '../_lib/health/case-manager.js'
import { createFollowup } from '../_lib/health/followup-manager.js'
import { toServiceDto, toSourceDto } from '../_lib/health/mappers.js'
import { audit } from '../_lib/audit.js'
import { handleError, json } from '../_lib/response.js'
import { ensureConversation, saveMessage } from '../_lib/health/conversation-manager.js'
import { saveAiRun } from '../_lib/health/ai-run-manager.js'
import { modelName } from '../_lib/env.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: { code: 'METHOD_NOT_ALLOWED', message: 'Método no permitido.' } })
  try {
    const startedAt = Date.now(); const user = await requireUser(req); enforceRateLimit(user.clerkUserId); const input = chatInputSchema.parse(req.body); const conversationId = await ensureConversation(user.clerkUserId, input.conversationId, input.message); await saveMessage(conversationId, 'USER', input.message); const safety = runSafetyGate(input.message)
    const orchestration = await orchestrate(input.message, safety.minimumPriority === 'EMERGENCY'); const triageResult = await triage(input.message, safety)
    const services = await findServices(triageResult, orchestration.needsServiceSearch); const content = await findApprovedContent(input.message, orchestration.needsApprovedContent)
    let answer = await createCitizenResponse(input.message, safety, triageResult, services, content)
    const validation = validateFinalResponse(answer, { minimumPriority: safety.minimumPriority, finalPriority: triageResult.priority, allowedServiceIds: services.map((item) => item.id), allowedSourceIds: content.map((item) => item.id) })
    if (!validation.valid) answer = { ...answer, reply: triageResult.priority === 'EMERGENCY' ? emergencyTemplate() : 'Puedo ofrecer orientación general de acceso. Para una evaluación clínica o indicaciones de tratamiento, consulta a un profesional de salud.', serviceIds: services.map((item) => item.id), sourceIds: content.map((item) => item.id), showEmergencyBanner: triageResult.priority === 'EMERGENCY' }
    await saveMessage(conversationId, 'ASSISTANT', answer.reply, { priority: triageResult.priority, serviceIds: answer.serviceIds, sourceIds: answer.sourceIds }); const savedCase = await saveCase({ clerkUserId: user.clerkUserId, conversationId, reason: input.message, triage: triageResult }); const followUp = answer.requiresFollowup && answer.followupType && answer.followupDelayHours ? await createFollowup(savedCase.id, answer.followupType, answer.followupDelayHours) : null
    await saveAiRun({ caseId: savedCase.id, conversationId, model: modelName(), durationMs: Date.now() - startedAt, status: 'SUCCEEDED', flags: safety.warningSigns })
    await audit(user.clerkUserId, 'AI_CHAT_COMPLETED', 'health_case', savedCase.id, { priority: triageResult.priority, safety: safety.warningSigns })
    return json(res, 200, { reply: answer.reply, conversation: { id: conversationId }, case: { id: savedCase.id, priority: savedCase.priority, priorityScore: savedCase.priority_score, status: savedCase.status, warningSigns: savedCase.warning_signs, requiresHumanReview: savedCase.requires_human_review }, services: services.filter((item) => answer.serviceIds.includes(item.id)).map(toServiceDto), sources: content.filter((item) => answer.sourceIds.includes(item.id)).map(toSourceDto), followUp: { required: Boolean(followUp), type: answer.followupType, scheduledAt: followUp?.scheduled_at ?? null }, ui: { showEmergencyBanner: answer.showEmergencyBanner, showServiceCards: answer.serviceIds.length > 0, showHumanReviewButton: answer.showHumanReviewButton } })
  } catch (error) { return handleError(res, error) }
}
