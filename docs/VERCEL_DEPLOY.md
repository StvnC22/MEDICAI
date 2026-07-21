# Despliegue en Vercel

Importa el repositorio, selecciona Node.js 20, agrega las variables en Development, Preview y Production y despliega. `vercel.json` construye `dist`, deja disponibles las rutas `/api` y ejecuta `/api/cron/followups` diariamente.

Define `VITE_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY` (o la clave heredada `SUPABASE_SERVICE_ROLE_KEY`), `OPENAI_API_KEY` y `CRON_SECRET` en los tres entornos. Configura el webhook de Clerk para el dominio final y revisa los logs de Functions tras cada despliegue.
