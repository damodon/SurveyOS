import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { syncUser } from '../lib/auth.js'
import { authenticate } from '../lib/auth.js'
import { db } from '../lib/db.js'
import { users } from '../db/schema.js'
import { eq } from 'drizzle-orm'

const syncSchema = z.object({
  cognitoId: z.string(),
  email: z.string().email(),
  name: z.string().min(1),
})

export async function authRoutes(app: FastifyInstance) {
  // POST /auth/sync — called by the frontend after successful Cognito sign-up/sign-in
  app.post('/sync', async (req, reply) => {
    const result = syncSchema.safeParse(req.body)
    if (!result.success) {
      return reply.status(400).send({ statusCode: 400, error: 'Bad Request', message: result.error.message })
    }
    const { cognitoId, email, name } = result.data
    const user = await syncUser(cognitoId, email, name)
    return reply.send(user)
  })

  // GET /auth/me — returns the current user
  app.get('/me', { preHandler: authenticate }, async (req, reply) => {
    const user = await db.query.users.findFirst({
      where: eq(users.id, req.user.id),
      with: { workspace: true },
    })
    return reply.send(user)
  })
}
