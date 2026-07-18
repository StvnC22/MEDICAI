# MedicAI

MedicAI orienta a personas de Manta y Ecuador para acceder al servicio de salud adecuado. No diagnostica, receta, indica dosis, sustituye a profesionales ni promete cupos o atención.

## Arquitectura

Vue 3 + Vite → Clerk → Vercel Functions → Safety Gate + agentes GPT-5.6 → Supabase. Toda la automatización está implementada directamente en TypeScript.

Los cinco componentes de IA son orquestación, clasificación, consulta de servicios, consulta de contenido aprobado y respuesta final. El Safety Gate y el validador final son código determinista y se ejecutan antes/después de la IA.

## Inicio local

```bash
cp .env.example .env.local
npm install
npm run dev
```

Ejecuta las migraciones de `supabase/migrations` en orden. Después valida:

```bash
npm run typecheck
npm test
npm run build
```

Sin claves, las pantallas muestran una configuración clara y un modo de demostración con datos señalados como ficticios; no simulan integraciones reales.

## Variables

Consulta `.env.example`. Las variables `CLERK_SECRET_KEY`, `CLERK_WEBHOOK_SIGNING_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY` y `CRON_SECRET` solo se usan en Vercel Functions.

## Despliegue

Consulta [Vercel](docs/VERCEL_DEPLOY.md), [Clerk](docs/CLERK_SETUP.md), [Supabase](docs/SUPABASE_SETUP.md) y [OpenAI](docs/OPENAI_SETUP.md). Antes de producción, sustituye todos los registros de demostración por información oficial verificada y completa una revisión de seguridad y de contenido clínico.
