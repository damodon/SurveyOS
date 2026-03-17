import 'dotenv/config'
import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import { authRoutes } from './routes/auth.js'
import { formRoutes } from './routes/forms.js'
import { campaignRoutes } from './routes/campaigns.js'

const app = Fastify({ logger: true })

// ── PLUGINS ───────────────────────────────────────────────────────────────
await app.register(cors, {
  origin: process.env['NODE_ENV'] === 'production'
    ? process.env['FRONTEND_URL']
    : true,
  credentials: true,
})
await app.register(helmet, { contentSecurityPolicy: false })

// ── ROUTES ────────────────────────────────────────────────────────────────
await app.register(authRoutes,     { prefix: '/auth' })
await app.register(formRoutes,     { prefix: '/forms' })
await app.register(campaignRoutes, { prefix: '/campaigns' })

// ── HEALTH ────────────────────────────────────────────────────────────────
app.get('/health', async () => ({ ok: true, ts: new Date().toISOString() }))

// ── START ─────────────────────────────────────────────────────────────────
const port = Number(process.env['PORT'] ?? 3001)
try {
  await app.listen({ port, host: '0.0.0.0' })
  console.log(`API running on http://localhost:${port}`)
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
