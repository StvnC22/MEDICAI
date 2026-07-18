# OpenAI

1. Crea una API key de servidor y almacénala como `OPENAI_API_KEY` solo en Vercel.
2. Define `OPENAI_MODEL=gpt-5.6` (o un modelo aprobado disponible para tu cuenta).
3. Ejecuta una conversación segura y confirma que `ai_runs` registra el modelo, duración, estado y flags; nunca razonamiento interno.

MedicAI usa Responses API con JSON Schema y valida cada salida con Zod. Si una salida falla, se reintenta una vez y cae a una respuesta segura.
