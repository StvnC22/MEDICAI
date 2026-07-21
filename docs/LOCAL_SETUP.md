# Configuración local

1. Conserva las claves privadas en `.env.local`; ese archivo no se sube a Git.
2. Instala las dependencias con `npm install`.
3. Ejecuta las migraciones de `supabase/migrations` en orden en el proyecto MEDICAI.
4. Para probar la aplicación completa (interfaz y `/api/*`), ejecuta:

```bash
npm run dev:functions
```

Abre la dirección que muestra Vercel, normalmente `http://localhost:3000`. Este comando requiere iniciar sesión y vincular un proyecto de Vercel con un nombre válido en minúsculas la primera vez. Ejecuta `npx vercel link` desde esta carpeta y selecciona o crea el proyecto correspondiente.

`npm run dev` inicia únicamente Vite y sirve bien para maquetación, pero no ejecuta las Functions ni permite probar conversaciones, perfil, casos o directorio real.

Antes de entregar cambios, valida:

```bash
npm run typecheck
npm test
npm run build
```
