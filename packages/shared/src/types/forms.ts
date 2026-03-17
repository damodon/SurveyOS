export type QuestionType =
  | 'short-text' | 'long-text' | 'email' | 'number' | 'phone'
  | 'single-choice' | 'multi-choice' | 'dropdown' | 'ranking' | 'image-choice'
  | 'nps' | 'star-rating' | 'numeric-rating' | 'slider'
  | 'matrix' | 'likert'
  | 'name' | 'address' | 'date' | 'time'
  | 'file-upload' | 'signature'
  | 'section-break' | 'statement' | 'page-break'

export type FormStatus = 'draft' | 'live' | 'closed'
export type FormMode = 'single' | 'multi' | 'conversational'

export type LogicOperator = 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'greater_than' | 'less_than' | 'is_empty' | 'is_not_empty'
export type LogicActionType = 'show' | 'hide' | 'skip_to' | 'end_survey' | 'redirect'

export interface LogicCondition {
  field: string
  operator: LogicOperator
  value: string
}

export interface LogicAction {
  type: LogicActionType
  targetQuestionId?: string | null
  targetUrl?: string | null
}

export interface LogicRule {
  id: string
  conditions: LogicCondition[]
  conditionLogic: 'all' | 'any'
  action: LogicAction
}

export interface Validation {
  type: 'minLength' | 'maxLength' | 'regex' | 'minValue' | 'maxValue'
  value: string | number
  message?: string
}

export interface Question {
  id: string
  formId: string
  type: QuestionType
  position: number
  question?: string
  hint?: string
  required: boolean
  hidden: boolean
  prefillParam?: string
  // Choice
  opts?: string[]
  allowOther?: boolean
  randomizeOpts?: boolean
  // Scale
  min?: number
  max?: number
  step?: number
  low?: string
  high?: string
  // Matrix/Likert
  rows?: string[]
  cols?: string[]
  multiSelect?: boolean
  // Layout
  title?: string
  desc?: string
  text?: string
  // Advanced
  validation?: Validation | null
  logic?: LogicRule[]
  label?: string
}

export interface FormSettings {
  mode: FormMode
  progressBar: boolean
  showQuestionNumbers: boolean
  shuffleQuestions: boolean
  closeDate: string | null
  redirectUrl: string | null
  thankYouMessage: string
}

export interface FormTheme {
  accentColor: string
  fontFamily: string
  logoUrl: string | null
}

export interface Form {
  id: string
  workspaceId: string
  title: string
  description: string
  status: FormStatus
  settings: FormSettings
  theme: FormTheme
  createdBy: string
  createdAt: string
  updatedAt: string
  questions?: Question[]
  responseCount?: number
}

// API payloads
export interface CreateFormInput {
  title: string
  description?: string
  settings?: Partial<FormSettings>
}

export interface UpdateFormInput {
  title?: string
  description?: string
  status?: FormStatus
  settings?: Partial<FormSettings>
  theme?: Partial<FormTheme>
}

export interface UpsertQuestionsInput {
  questions: Omit<Question, 'formId'>[]
}
