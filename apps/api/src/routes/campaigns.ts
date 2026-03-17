import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { eq, and, desc } from 'drizzle-orm'
import { db } from '../lib/db.js'
import { campaigns } from '../db/schema.js'
import { authenticate } from '../lib/auth.js'

const createCampaignSchema = z.object({
  name: z.string().min(1),
  type: z.enum(['nps', 'transactional', 'csat', 'ces', 'survey']),
  formId: z.string().nullable().optional(),
  npsQuestion: z.string().optional(),
  audienceConfig: z.record(z.unknown()).optional(),
  emailConfig: z.record(z.unknown()).optional(),
  scheduleConfig: z.record(z.unknown()).optional(),
  automationConfig: z.record(z.unknown()).optional(),
})

const updateCampaignSchema = createCampaignSchema.partial().extend({
  status: z.enum(['draft', 'scheduled', 'sending', 'paused', 'completed']).optional(),
})

const defaultStats = {
  sent: 0, delivered: 0, opened: 0, clicked: 0, responded: 0,
  npsScore: null, promoters: 0, passives: 0, detractors: 0, openDetractors: 0,
}

export async function campaignRoutes(app: FastifyInstance) {
  app.addHook('preHandler', authenticate)

  // GET /campaigns
  app.get('/', async (req, reply) => {
    const list = await db.query.campaigns.findMany({
      where: eq(campaigns.workspaceId, req.user.workspaceId),
      orderBy: [desc(campaigns.updatedAt)],
    })
    return reply.send(list)
  })

  // POST /campaigns
  app.post('/', async (req, reply) => {
    const result = createCampaignSchema.safeParse(req.body)
    if (!result.success) {
      return reply.status(400).send({ statusCode: 400, error: 'Bad Request', message: result.error.message })
    }

    const [campaign] = await db.insert(campaigns).values({
      workspaceId: req.user.workspaceId,
      name: result.data.name,
      type: result.data.type,
      formId: result.data.formId ?? null,
      npsQuestion: result.data.npsQuestion ?? 'How likely are you to recommend us to a friend or colleague?',
      audienceConfig: result.data.audienceConfig ?? {},
      emailConfig: result.data.emailConfig ?? {},
      scheduleConfig: result.data.scheduleConfig ?? {},
      automationConfig: result.data.automationConfig ?? {},
      stats: defaultStats,
      createdBy: req.user.id,
    }).returning()

    return reply.status(201).send(campaign)
  })

  // GET /campaigns/:id
  app.get('/:id', async (req, reply) => {
    const { id } = req.params as { id: string }

    const campaign = await db.query.campaigns.findFirst({
      where: and(eq(campaigns.id, id), eq(campaigns.workspaceId, req.user.workspaceId)),
    })

    if (!campaign) {
      return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Campaign not found' })
    }

    return reply.send(campaign)
  })

  // PATCH /campaigns/:id
  app.patch('/:id', async (req, reply) => {
    const { id } = req.params as { id: string }
    const result = updateCampaignSchema.safeParse(req.body)
    if (!result.success) {
      return reply.status(400).send({ statusCode: 400, error: 'Bad Request', message: result.error.message })
    }

    const existing = await db.query.campaigns.findFirst({
      where: and(eq(campaigns.id, id), eq(campaigns.workspaceId, req.user.workspaceId)),
    })
    if (!existing) {
      return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Campaign not found' })
    }

    const [updated] = await db.update(campaigns)
      .set({ ...result.data, updatedAt: new Date() })
      .where(eq(campaigns.id, id))
      .returning()

    return reply.send(updated)
  })

  // DELETE /campaigns/:id
  app.delete('/:id', async (req, reply) => {
    const { id } = req.params as { id: string }

    const existing = await db.query.campaigns.findFirst({
      where: and(eq(campaigns.id, id), eq(campaigns.workspaceId, req.user.workspaceId)),
    })
    if (!existing) {
      return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Campaign not found' })
    }

    await db.delete(campaigns).where(eq(campaigns.id, id))
    return reply.status(204).send()
  })

  // POST /campaigns/:id/launch
  app.post('/:id/launch', async (req, reply) => {
    const { id } = req.params as { id: string }

    const existing = await db.query.campaigns.findFirst({
      where: and(eq(campaigns.id, id), eq(campaigns.workspaceId, req.user.workspaceId)),
    })
    if (!existing) {
      return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Campaign not found' })
    }
    if (existing.status !== 'draft' && existing.status !== 'scheduled') {
      return reply.status(409).send({ statusCode: 409, error: 'Conflict', message: 'Campaign is already active or completed' })
    }

    const [updated] = await db.update(campaigns)
      .set({ status: 'scheduled', launchedAt: new Date(), updatedAt: new Date() })
      .where(eq(campaigns.id, id))
      .returning()

    return reply.send(updated)
  })

  // POST /campaigns/:id/pause
  app.post('/:id/pause', async (req, reply) => {
    const { id } = req.params as { id: string }

    const [updated] = await db.update(campaigns)
      .set({ status: 'paused', updatedAt: new Date() })
      .where(and(eq(campaigns.id, id), eq(campaigns.workspaceId, req.user.workspaceId)))
      .returning()

    if (!updated) {
      return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Campaign not found' })
    }

    return reply.send(updated)
  })
}
