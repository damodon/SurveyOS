import { CognitoJwtVerifier } from 'aws-jwt-verify'
import type { FastifyRequest, FastifyReply } from 'fastify'
import { db } from './db.js'
import { users, workspaces } from '../db/schema.js'
import { eq } from 'drizzle-orm'

const verifier = CognitoJwtVerifier.create({
  userPoolId: process.env['COGNITO_USER_POOL_ID']!,
  tokenUse: 'access',
  clientId: process.env['COGNITO_CLIENT_ID']!,
})

export interface AuthUser {
  id: string
  cognitoId: string
  email: string
  name: string
  workspaceId: string
  role: 'admin' | 'editor' | 'viewer'
}

declare module 'fastify' {
  interface FastifyRequest {
    user: AuthUser
  }
}

export async function authenticate(req: FastifyRequest, reply: FastifyReply) {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return reply.status(401).send({ statusCode: 401, error: 'Unauthorized', message: 'Missing authorization header' })
  }

  const token = authHeader.slice(7)
  try {
    const payload = await verifier.verify(token)
    const cognitoId = payload.sub

    // Look up user in our DB
    const user = await db.query.users.findFirst({
      where: eq(users.cognitoId, cognitoId),
    })

    if (!user) {
      return reply.status(401).send({ statusCode: 401, error: 'Unauthorized', message: 'User not found. Please complete registration.' })
    }

    req.user = {
      id: user.id,
      cognitoId: user.cognitoId,
      email: user.email,
      name: user.name,
      workspaceId: user.workspaceId,
      role: user.role,
    }
  } catch {
    return reply.status(401).send({ statusCode: 401, error: 'Unauthorized', message: 'Invalid or expired token' })
  }
}

// Called after first Cognito sign-up to sync user to our DB
export async function syncUser(cognitoId: string, email: string, name: string) {
  // Check if user already exists
  const existing = await db.query.users.findFirst({
    where: eq(users.cognitoId, cognitoId),
  })
  if (existing) return existing

  // Create a workspace for the user
  const slug = email.split('@')[0]!.toLowerCase().replace(/[^a-z0-9]/g, '') + '-' + Date.now().toString(36)
  const [workspace] = await db.insert(workspaces).values({
    name: name + "'s Workspace",
    slug,
    plan: 'free',
  }).returning()

  // Create the user
  const [user] = await db.insert(users).values({
    cognitoId,
    email,
    name,
    workspaceId: workspace!.id,
    role: 'admin',
  }).returning()

  return user
}
