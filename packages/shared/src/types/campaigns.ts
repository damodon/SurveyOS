export type CampaignType = 'nps' | 'transactional' | 'csat' | 'ces' | 'survey'
export type CampaignStatus = 'draft' | 'scheduled' | 'sending' | 'paused' | 'completed'
export type RecurrenceType = 'one_time' | 'monthly' | 'quarterly' | 'annual'

export interface EmailConfig {
  fromName: string
  subjectLine: string
  brandColor: string
  customDomain: string | null
  ampEnabled: boolean
  brandLogoUrl: string | null
}

export interface AudienceConfig {
  segment: 'all' | 'enterprise' | 'smb' | 'custom'
  customEmails: string[]
  cooldownDays: number
  maxSendsPerContact: number
  honorUnsubscribes: boolean
}

export interface ScheduleConfig {
  sendAt: string | null
  sendTimeStrategy: 'optimised' | 'fixed'
  sendTimeFixed: string
  timezoneAware: boolean
  recurrence: RecurrenceType
}

export interface AutomationConfig {
  reminderEnabled: boolean
  reminderAfterDays: number
  crmAction: null | { type: string; trigger: string }
  slackNotify: boolean
  aiTagging: boolean
  // Follow-ups
  followupPromoter?: string
  followupPassive?: string
  followupDetractor?: string
}

export interface CampaignStats {
  sent: number
  delivered: number
  opened: number
  clicked: number
  responded: number
  npsScore: number | null
  promoters: number
  passives: number
  detractors: number
  openDetractors: number
}

export interface Campaign {
  id: string
  workspaceId: string
  name: string
  type: CampaignType
  status: CampaignStatus
  formId: string | null
  // NPS-specific
  npsQuestion: string
  audienceConfig: AudienceConfig
  emailConfig: EmailConfig
  scheduleConfig: ScheduleConfig
  automationConfig: AutomationConfig
  stats: CampaignStats
  createdBy: string
  createdAt: string
  updatedAt: string
  launchedAt: string | null
}

export interface CreateCampaignInput {
  name: string
  type: CampaignType
  formId?: string | null
  npsQuestion?: string
  audienceConfig?: Partial<AudienceConfig>
  emailConfig?: Partial<EmailConfig>
  scheduleConfig?: Partial<ScheduleConfig>
  automationConfig?: Partial<AutomationConfig>
}

export interface UpdateCampaignInput extends Partial<CreateCampaignInput> {
  status?: CampaignStatus
}
