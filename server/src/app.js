import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import healthRouter from './routes/health.js'
import quotesRouter from './routes/quotes.js'
import authRouter   from './routes/auth.js'
import meRouter     from './routes/me.js'
import aiRouter     from './routes/ai.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()

// CORS only needed in development (same origin in production Docker build)
if (process.env.NODE_ENV !== 'production') {
  app.use(cors({
    origin: [
      'http://localhost:5173',
      'http://localhost:5174',
      'http://localhost:5175',
      'http://localhost:5176',
    ],
    credentials: true,
  }))
}

app.use(express.json())

// ── API routes ───────────────────────────────────────────────────────────────
app.use('/api',        healthRouter)
app.use('/api/quotes', quotesRouter)
app.use('/api/auth',   authRouter)
app.use('/api/me',     meRouter)
app.use('/api/ai',    aiRouter)

// ── Frontend static (production only) ────────────────────────────────────────
if (process.env.NODE_ENV === 'production') {
  const dist = path.resolve(__dirname, '../../dist')

  app.use(express.static(dist))

  // SPA fallback: any non-API route returns index.html
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')))
}

export default app
