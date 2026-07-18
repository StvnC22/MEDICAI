export interface ProfileRow {
  clerk_user_id: string
  display_name: string | null
  phone: string | null
  city: string | null
  sector: string | null
  font_scale: number
  high_contrast: boolean
  speech_enabled: boolean
  role: 'CITIZEN' | 'OPERATOR' | 'ADMIN'
}
