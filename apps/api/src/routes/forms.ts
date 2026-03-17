import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { eq, and, desc, count } from 'drizzle-orm'
import { db } from '../lib/db.js'
import { forms, questions, responses } from '../db/schema.js'
import { authenticate } from '../lib/auth.js'

const createFormSchema = z.object({
  title: z.string().min(1).default('Untitled Form'),
  description: z.string().default(''),
  settings: z.record(z.unknown()).optional(),
})

const updateFormSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  status: z.enum(['draft', 'live', 'closed']).optional(),
  settings: z.record(z.unknown()).optional(),
  theme: z.record(z.unknown()).optional(),
})

const upsertQuestionsSchema = z.object({
  questions: z.array(z.object({
    id: z.string(),
    type: z.string(),
    position: z.number(),
    question: z.string().optional().default(''),
    hint: z.string().optional().default(''),
    required: z.boolean().default(false),
    hidden: z.boolean().default(false),
    prefillParam: z.string().optional().default(''),
    settings: z.record(z.unknown()).default({}),
    logic: z.array(z.unknown()).default([]),
  }))
})

export async function formRoutes(app: FastifyInstance) {
  // All form routes require auth
  app.addHook('preHandler', authenticate)

  // GET /forms
  app.get('/', async (req, reply) => {
    const formList = await db
      .select({
        id: forms.id,
        title: forms.title,
        description: forms.description,
        status: forms.status,
        createdAt: forms.createdAt,
        updatedAt: forms.updatedAt,
        responseCount: count(responses.id),
      })
      .from(forms)
      .leftJoin(responses, eq(responses.formId, forms.id))
      .where(eq(forms.workspaceId, req.user.workspaceId))
      .groupBy(forms.id)
      .orderBy(desc(forms.updatedAt))

    return reply.send(formList)
  })

  // POST /forms
  app.post('/', async (req, reply) => {
    const result = createFormSchema.safeParse(req.body)
    if (!result.success) {
      return reply.status(400).send({ statusCode: 400, error: 'Bad Request', message: result.error.message })
    }

    const [form] = await db.insert(forms).values({
      workspaceId: req.user.workspaceId,
      title: result.data.title,
      description: result.data.description,
      createdBy: req.user.id,
    }).returning()

    return reply.status(201).send(form)
  })

  // GET /forms/:id
  app.get('/:id', async (req, reply) => {
    const { id } = req.params as { id: string }

    const form = await db.query.forms.findFirst({
      where: and(eq(forms.id, id), eq(forms.workspaceId, req.user.workspaceId)),
      with: {
        questions: { orderBy: [questions.position] },
      },
    })

    if (!form) {
      return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Form not found' })
    }

    return reply.send(form)
  })

  // PATCH /forms/:id
  app.patch('/:id', async (req, reply) => {
    const { id } = req.params as { id: string }
    const result = updateFormSchema.safeParse(req.body)
    if (!result.success) {
      return reply.status(400).send({ statusCode: 400, error: 'Bad Request', message: result.error.message })
    }

    const existing = await db.query.forms.findFirst({
      where: and(eq(forms.id, id), eq(forms.workspaceId, req.user.workspaceId)),
    })
    if (!existing) {
      return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Form not found' })
    }

    const [updated] = await db.update(forms)
      .set({ ...result.data, updatedAt: new Date() })
      .where(eq(forms.id, id))
      .returning()

    return reply.send(updated)
  })

  // DELETE /forms/:id
  app.delete('/:id', async (req, reply) => {
    const { id } = req.params as { id: string }

    const existing = await db.query.forms.findFirst({
      where: and(eq(forms.id, id), eq(forms.workspaceId, req.user.workspaceId)),
    })
    if (!existing) {
      return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Form not found' })
    }

    await db.delete(forms).where(eq(forms.id, id))
    return reply.status(204).send()
  })

  // PUT /forms/:id/questions — full replace of all questions (builder save)
  app.put('/:id/questions', async (req, reply) => {
    const { id } = req.params as { id: string }
    const result = upsertQuestionsSchema.safeParse(req.body)
    if (!result.success) {
      return reply.status(400).send({ statusCode: 400, error: 'Bad Request', message: result.error.message })
    }

    const form = await db.query.forms.findFirst({
      where: and(eq(forms.id, id), eq(forms.workspaceId, req.user.workspaceId)),
    })
    if (!form) {
      return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Form not found' })
    }

    // Delete existing questions and replace — simplest approach for builder
    await db.delete(questions).where(eq(questions.formId, id))

    if (result.data.questions.length > 0) {
      await db.insert(questions).values(
        result.data.questions.map(q => ({
          id: q.id,
          formId: id,
          type: q.type,
          position: q.position,
          question: q.question ?? '',
          hint: q.hint ?? '',
          required: q.required,
          hidden: q.hidden,
          prefillParam: q.prefillParam ?? '',
          settings: q.settings,
          logic: q.logic,
        }))
      )
    }

    // Touch form updatedAt
    await db.update(forms).set({ updatedAt: new Date() }).where(eq(forms.id, id))

    const saved = await db.query.questions.findMany({
      where: eq(questions.formId, id),
      orderBy: [questions.position],
    })

    return reply.send(saved)
  })

  // POST /forms/:id/publish
  app.post('/:id/publish', async (req, reply) => {
    const { id } = req.params as { id: string }

    const [updated] = await db.update(forms)
      .set({ status: 'live', updatedAt: new Date() })
      .where(and(eq(forms.id, id), eq(forms.workspaceId, req.user.workspaceId)))
      .returning()

    if (!updated) {
      return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Form not found' })
    }

    return reply.send(updated)
  })
}
