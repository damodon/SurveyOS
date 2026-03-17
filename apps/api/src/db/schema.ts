import {
  pgTable, text, timestamp, boolean, integer, jsonb, pgEnum
} from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

// ── ENUMS ──────────────────────────────────────────────────────────────────
export const workspacePlanEnum = pgEnum('workspace_plan', ['free', 'starter', 'business', 'enterprise'])
export const userRoleEnum      = pgEnum('user_role',      ['admin', 'editor', 'viewer'])
export const formStatusEnum    = pgEnum('form_status',    ['draft', 'live', 'closed'])
export const campaignTypeEnum  = pgEnum('campaign_type',  ['nps', 'transactional', 'csat', 'ces', 'survey'])
export const campaignStatusEnum = pgEnum('campaign_status', ['draft', 'scheduled', 'sending', 'paused', 'completed'])

// ── WORKSPACES ─────────────────────────────────────────────────────────────
export const workspaces = pgTable('workspaces', {
  id:        text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  name:      text('name').notNull(),
  slug:      text('slug').notNull().unique(),
  plan:      workspacePlanEnum('plan').notNull().default('free'),
  logoUrl:   text('logo_url'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// ── USERS ──────────────────────────────────────────────────────────────────
export const users = pgTable('users', {
  id:          text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  cognitoId:   text('cognito_id').notNull().unique(),
  email:       text('email').notNull().unique(),
  name:        text('name').notNull(),
  workspaceId: text('workspace_id').notNull().references(() => workspaces.id, { onDelete: 'cascade' }),
  role:        userRoleEnum('role').notNull().default('editor'),
  avatarUrl:   text('avatar_url'),
  createdAt:   timestamp('created_at').notNull().defaultNow(),
  updatedAt:   timestamp('updated_at').notNull().defaultNow(),
})

// ── FORMS ──────────────────────────────────────────────────────────────────
export const forms = pgTable('forms', {
  id:          text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  workspaceId: text('workspace_id').notNull().references(() => workspaces.id, { onDelete: 'cascade' }),
  title:       text('title').notNull().default('Untitled Form'),
  description: text('description').notNull().default(''),
  status:      formStatusEnum('status').notNull().default('draft'),
  settings:    jsonb('settings').notNull().$type<{
    mode: 'single' | 'multi' | 'conversational'
    progressBar: boolean
    showQuestionNumbers: boolean
    shuffleQuestions: boolean
    closeDate: string | null
    redirectUrl: string | null
    thankYouMessage: string
  }>().default({
    mode: 'single',
    progressBar: true,
    showQuestionNumbers: true,
    shuffleQuestions: false,
    closeDate: null,
    redirectUrl: null,
    thankYouMessage: 'Thank you for your response!',
  }),
  theme: jsonb('theme').notNull().$type<{
    accentColor: string
    fontFamily: string
    logoUrl: string | null
  }>().default({ accentColor: '#4f7cff', fontFamily: 'DM Sans', logoUrl: null }),
  createdBy:   text('created_by').notNull().references(() => users.id),
  createdAt:   timestamp('created_at').notNull().defaultNow(),
  updatedAt:   timestamp('updated_at').notNull().defaultNow(),
})

// ── QUESTIONS ──────────────────────────────────────────────────────────────
export const questions = pgTable('questions', {
  id:            text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  formId:        text('form_id').notNull().references(() => forms.id, { onDelete: 'cascade' }),
  type:          text('type').notNull(),
  position:      integer('position').notNull().default(0),
  question:      text('question').default(''),
  hint:          text('hint').default(''),
  required:      boolean('required').notNull().default(false),
  hidden:        boolean('hidden').notNull().default(false),
  prefillParam:  text('prefill_param').default(''),
  // Stored as JSONB for flexibility
  settings: jsonb('settings').notNull().$type<Record<string, unknown>>().default({}),
  logic:    jsonb('logic').notNull().$type<unknown[]>().default([]),
  createdAt:     timestamp('created_at').notNull().defaultNow(),
  updatedAt:     timestamp('updated_at').notNull().defaultNow(),
})

// ── CAMPAIGNS ─────────────────────────────────────────────────────────────
export const campaigns = pgTable('campaigns', {
  id:               text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  workspaceId:      text('workspace_id').notNull().references(() => workspaces.id, { onDelete: 'cascade' }),
  name:             text('name').notNull(),
  type:             campaignTypeEnum('type').notNull(),
  status:           campaignStatusEnum('status').notNull().default('draft'),
  formId:           text('form_id').references(() => forms.id, { onDelete: 'set null' }),
  npsQuestion:      text('nps_question').notNull().default('How likely are you to recommend us?'),
  audienceConfig:   jsonb('audience_config').notNull().$type<Record<string, unknown>>().default({}),
  emailConfig:      jsonb('email_config').notNull().$type<Record<string, unknown>>().default({}),
  scheduleConfig:   jsonb('schedule_config').notNull().$type<Record<string, unknown>>().default({}),
  automationConfig: jsonb('automation_config').notNull().$type<Record<string, unknown>>().default({}),
  stats: jsonb('stats').notNull().$type<{
    sent: number; delivered: number; opened: number; clicked: number; responded: number
    npsScore: number | null; promoters: number; passives: number; detractors: number; openDetractors: number
  }>().default({ sent:0, delivered:0, opened:0, clicked:0, responded:0, npsScore:null, promoters:0, passives:0, detractors:0, openDetractors:0 }),
  createdBy:   text('created_by').notNull().references(() => users.id),
  createdAt:   timestamp('created_at').notNull().defaultNow(),
  updatedAt:   timestamp('updated_at').notNull().defaultNow(),
  launchedAt:  timestamp('launched_at'),
})

// ── RESPONSES ─────────────────────────────────────────────────────────────
export const responses = pgTable('responses', {
  id:              text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  formId:          text('form_id').notNull().references(() => forms.id, { onDelete: 'cascade' }),
  campaignId:      text('campaign_id').references(() => campaigns.id, { onDelete: 'set null' }),
  respondentEmail: text('respondent_email'),
  answers:         jsonb('answers').notNull().$type<Record<string, unknown>>().default({}),
  metadata:        jsonb('metadata').notNull().$type<Record<string, unknown>>().default({}),
  createdAt:       timestamp('created_at').notNull().defaultNow(),
})

// ── RELATIONS ─────────────────────────────────────────────────────────────
export const workspacesRelations = relations(workspaces, ({ many }) => ({
  users:     many(users),
  forms:     many(forms),
  campaigns: many(campaigns),
}))

export const usersRelations = relations(users, ({ one }) => ({
  workspace: one(workspaces, { fields: [users.workspaceId], references: [workspaces.id] }),
}))

export const formsRelations = relations(forms, ({ one, many }) => ({
  workspace: one(workspaces, { fields: [forms.workspaceId], references: [workspaces.id] }),
  creator:   one(users,      { fields: [forms.createdBy],   references: [users.id] }),
  questions: many(questions),
  responses: many(responses),
}))

export const questionsRelations = relations(questions, ({ one }) => ({
  form: one(forms, { fields: [questions.formId], references: [forms.id] }),
}))

export const campaignsRelations = relations(campaigns, ({ one, many }) => ({
  workspace: one(workspaces, { fields: [campaigns.workspaceId], references: [workspaces.id] }),
  form:      one(forms,      { fields: [campaigns.formId],      references: [forms.id] }),
  creator:   one(users,      { fields: [campaigns.createdBy],   references: [users.id] }),
  responses: many(responses),
}))

export const responsesRelations = relations(responses, ({ one }) => ({
  form:     one(forms,     { fields: [responses.formId],     references: [forms.id] }),
  campaign: one(campaigns, { fields: [responses.campaignId], references: [campaigns.id] }),
}))
