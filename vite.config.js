import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

/**
 * Mounts the server-side /api handler inside `vite dev` and `vite preview`,
 * so `npm run dev` gives a working assistant with no second process.
 * Server-only env vars (OPENAI_API_KEY, OPENAI_MODEL) are copied to process.env here —
 * they are NOT prefixed with VITE_ and are therefore never exposed to the browser bundle.
 */
function apiPlugin(mode) {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['OPENAI_API_KEY', 'OPENAI_MODEL']) {
    if (env[key] && !process.env[key]) process.env[key] = env[key]
  }
  const mount = (server) => {
    server.middlewares.use('/api', async (req, res, next) => {
      const { handleApi } = await import(pathToFileURL(path.resolve('server/chat.js')).href)
      handleApi(req, res, next)
    })
  }
  return { name: 'esy-api', configureServer: mount, configurePreviewServer: mount }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), apiPlugin(mode)],
}))
