import OpenAI from 'openai'
import { z } from 'zod'
import { getOpenAiEnv, modelName } from '../env.js'
import { ApiError } from '../errors.js'

export async function runStructured<T>(schema: z.ZodType<T>, name: string, instructions: string, input: string, fallback: T): Promise<{ value: T; responseId?: string; model: string }> {
  try {
    const client = new OpenAI({ apiKey: getOpenAiEnv().OPENAI_API_KEY })
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const response = await client.responses.create({ model: modelName(), instructions: attempt ? `${instructions}\nCorrige tu salida para que cumpla exactamente el esquema.` : instructions, input, text: { format: { type: 'json_schema', name, strict: true, schema: z.toJSONSchema(schema) as Record<string, unknown> } } })
      const parsed = schema.safeParse(JSON.parse(response.output_text))
      if (parsed.success) return { value: parsed.data, responseId: response.id, model: modelName() }
    }
  } catch { /* The caller receives its constrained safe fallback. */ }
  return { value: fallback, model: modelName() }
}
export const unavailable = () => new ApiError('OPENAI_UNAVAILABLE', 'La orientación inteligente no está disponible temporalmente.', 503)
