/**
 * Production server: serves the built app (dist/) and the /api endpoints.
 * Run with `npm start` after `npm run build`. Reads OPENAI_API_KEY from the environment or .env.
 */
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { handleApi } from './chat.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const app = express()
app.disable('x-powered-by')

app.use('/api', (req, res, next) => handleApi(req, res, next))
app.use('/api', (req, res) => res.status(404).json({ status: 'error', message: 'Not found' }))
app.use(express.static(dist, { index: false, maxAge: '1h' }))
app.get(/.*/, (req, res) => res.sendFile(path.join(dist, 'index.html')))

const port = Number(process.env.PORT) || 4173
app.listen(port, () => {
  console.log(`GET Companion running on http://localhost:${port}`)
  if (!process.env.OPENAI_API_KEY) console.log('Note: OPENAI_API_KEY is not set — the assistant will show as unavailable.')
})
