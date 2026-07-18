# Despliegue en Vercel

Importa el repositorio, selecciona Node.js 20, agrega las variables en Development, Preview y Production y despliega. `vercel.json` construye `dist`, deja disponibles las rutas `/api` y ejecuta `/api/cron/followups` diariamente.

Define `CRON_SECRET`; Vercel envía este valor en `Authorization: Bearer`. Configura el webhook de Clerk para el dominio final y revisa los logs de Functions tras cada despliegue.
