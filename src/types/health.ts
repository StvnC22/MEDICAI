export type Priority = 'EMERGENCY' | 'PRIORITY' | 'ROUTINE' | 'PREVENTIVE'
export type CaseStatus = 'OPEN' | 'IN_REVIEW' | 'FOLLOW_UP' | 'CLOSED'

export interface HealthService {
  id: string
  name: string
  city: string
  sector?: string
  serviceType: string
  specialties: string[]
  address: string
  phone?: string
  emergency: boolean
  accessibility: string[]
  isDemo: boolean
  /** Visible only in administrative views; public queries return active records. */
  active?: boolean
  verifiedAt?: string
}

export interface HealthCase {
  id: string
  priority: Priority
  priorityScore: number
  status: CaseStatus
  reason: string
  warningSigns: string[]
  requiresHumanReview: boolean
  createdAt: string
  summary?: string
}

export interface Followup {
  id: string
  type: 'confirm_attention' | 'send_reminder' | 'human_review' | 'close_case' | 'reopen_case'
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'
  scheduledAt: string
  outcome?: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: string
  priority?: Priority
  services?: HealthService[]
  sources?: Source[]
}

export interface Conversation {
  id: string
  title: string
  updatedAt: string
}

export interface Source {
  id: string
  title: string
  url?: string
  isDemo?: boolean
}
