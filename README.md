# MedicAI

MedicAI orienta a personas de Manta y Ecuador para acceder al servicio de salud adecuado. No diagnostica, receta, indica dosis, sustituye a profesionales ni promete cupos o atención.

## Arquitectura

Vue 3 + Vite → Clerk → Vercel Functions → Safety Gate + agentes GPT-5.6 → Supabase. Clerk gestiona el inicio de sesión; Supabase guarda los perfiles, conversaciones, casos y directorio. Las claves de servidor nunca llegan al navegador.

## Inicio local

```bash
npm install
npm run dev:functions
```

Completa `.env.local` con las variables de `.env.example` y abre la dirección de Vercel, normalmente `http://localhost:3000`. `npm run dev` sirve solo para diseño con Vite; no ejecuta las rutas `/api`.

Ejecuta las migraciones de `supabase/migrations` en orden. Después valida:

```bash
npm run typecheck
npm test
npm run build
```

## Variables

Consulta `.env.example`. `CLERK_SECRET_KEY`, `CLERK_WEBHOOK_SIGNING_SECRET`, `SUPABASE_SECRET_KEY` (o la clave heredada `SUPABASE_SERVICE_ROLE_KEY`), `OPENAI_API_KEY` y `CRON_SECRET` solo se usan en Functions.

## Datos de demostración

Los registros que continúan siendo demostrativos se identifican dentro de la interfaz. Sustitúyelos por fuentes oficiales verificadas antes de uso público.

## Despliegue

Consulta [Vercel](docs/VERCEL_DEPLOY.md), [Clerk](docs/CLERK_SETUP.md), [Supabase](docs/SUPABASE_SETUP.md) y [OpenAI](docs/OPENAI_SETUP.md). Antes de producción, revisa las variables por entorno, configura el webhook de Clerk y sustituye los registros demostrativos por información oficial verificada.
