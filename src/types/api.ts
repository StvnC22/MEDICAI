import type { HealthCase, HealthService, Source } from './health'

export interface ChatApiResponse {
  reply: string
  conversation: { id: string }
  case: HealthCase
  services: HealthService[]
  sources: Source[]
  followUp: { required: boolean; type: string | null; scheduledAt: string | null }
  ui: { showEmergencyBanner: boolean; showServiceCards: boolean; showHumanReviewButton: boolean }
}
