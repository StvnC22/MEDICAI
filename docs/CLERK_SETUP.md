# Clerk

1. Crea una aplicación Clerk y agrega sus rutas `/sign-in` y `/sign-up`.
2. Copia la clave publicable a `VITE_CLERK_PUBLISHABLE_KEY` y la secreta a `CLERK_SECRET_KEY`.
3. Configura el webhook hacia `/api/webhooks/clerk` y guarda su secret en `CLERK_WEBHOOK_SIGNING_SECRET`.
4. En Clerk Connect con Supabase, habilita la compatibilidad y asegura que el token de sesión incluya `role: authenticated`.

La aplicación nunca usa Supabase Auth para iniciar sesión.
