import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { generateGeminiReply } from './server/geminiCore.js'

function localGeminiApi(apiKey: string | undefined): Plugin {
  return {
    name: 'local-gemini-api',
    configureServer(server) {
      server.middlewares.use('/api/gemini', (request, response, next) => {
        if (request.method !== 'POST') {
          response.statusCode = 405
          response.end(JSON.stringify({ error: 'METHOD_NOT_ALLOWED' }))
          return
        }

        let rawBody = ''
        request.on('data', (chunk) => { rawBody += chunk })
        request.on('end', async () => {
          response.setHeader('Content-Type', 'application/json')
          response.setHeader('Cache-Control', 'no-store')
          try {
            const answer = await generateGeminiReply(JSON.parse(rawBody || '{}'), apiKey)
            response.statusCode = 200
            response.end(JSON.stringify({ answer }))
          } catch (error) {
            const code = error instanceof Error ? error.message : 'UNKNOWN_ERROR'
            response.statusCode = code === 'INVALID_MESSAGE' ? 400 : code === 'API_KEY_MISSING' ? 503 : 502
            response.end(JSON.stringify({ error: code }))
          }
        })
        request.on('error', next)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localGeminiApi(env.GEMINI_API_KEY)],
    build: { outDir: 'server-dist/public' },
  }
})
