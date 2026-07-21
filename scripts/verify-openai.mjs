import fs from 'node:fs'
import OpenAI from 'openai'
import { z } from 'zod'

function readEnvFile(path) {
  if (!fs.existsSync(path)) return {}
  const env = {}
  for (const line of fs.readFileSync(path, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq <= 0) continue
    env[trimmed.slice(0, eq)] = trimmed.slice(eq + 1).trim()
  }
  return env
}

const fileEnv = readEnvFile('.env.local')
const apiKey = (process.env.OPENAI_API_KEY || fileEnv.OPENAI_API_KEY || '').trim()
const misplacedKey = (fileEnv.VITE_OPENAI_API_KEY || '').trim()
const model = (process.env.OPENAI_MODEL || fileEnv.OPENAI_MODEL || 'gpt-5.6').trim()

console.log('openai_api_key:', apiKey ? `set (${apiKey.length} chars)` : 'missing')
console.log('openai_model:', model)
if (!apiKey && misplacedKey) {
  console.log('warning: VITE_OPENAI_API_KEY is set but OPENAI_API_KEY is empty; server Functions will not use the VITE_ variable.')
  console.log('warning: remove VITE_OPENAI_API_KEY and put the key only in OPENAI_API_KEY (server-side).')
}

if (!apiKey) {
  console.log('result: cannot test server config — set OPENAI_API_KEY in .env.local or Vercel')
  process.exit(2)
}

const client = new OpenAI({ apiKey: apiKey })

try {
  const response = await client.responses.create({
    model,
    instructions: 'Responde exactamente una palabra: OK',
    input: 'Verificación MedicAI',
  })
  console.log('result: success')
  console.log('response_id:', response.id)
  console.log('output:', (response.output_text || '').trim().slice(0, 80))

  const pingSchema = z.object({ ok: z.literal(true) })
  const structured = await client.responses.create({
    model,
    instructions: 'Responde JSON con ok true.',
    input: 'structured ping',
    text: {
      format: {
        type: 'json_schema',
        name: 'medicai_ping',
        strict: true,
        schema: z.toJSONSchema(pingSchema),
      },
    },
  })
  const parsed = pingSchema.safeParse(JSON.parse(structured.output_text))
  console.log('structured_json:', parsed.success ? 'valid' : 'invalid')
} catch (error) {
  const err = error
  console.log('result: failed')
  console.log('status:', err.status ?? 'n/a')
  console.log('code:', err.code ?? 'n/a')
  console.log('message:', err.message ?? String(err))
  process.exit(1)
}
