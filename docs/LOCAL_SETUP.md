# Configuración local

1. Copia `.env.example` a `.env.local` y conserva las claves privadas fuera de Git.
2. Instala dependencias con `npm install`.
3. Ejecuta las cuatro migraciones SQL en el panel SQL de Supabase.
4. Ejecuta `npm run dev`. Para probar las Functions localmente usa `vercel dev` después de vincular el proyecto.

El frontend inicia aun sin credenciales para presentar la pantalla de configuración y la interfaz de demostración.
