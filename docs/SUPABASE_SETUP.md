# Supabase

Ejecuta `001_medicai_schema.sql`, `002_medicai_indexes.sql`, `003_medicai_rls.sql` y `004_medicai_seed.sql` en ese orden. Configura la integración Third-Party Auth con Clerk y prueba las políticas con un token Clerk que contenga `sub` y `role: authenticated`.

RLS está activado para todas las tablas públicas. Las escrituras administrativas pasan por Functions con `SUPABASE_SERVICE_ROLE_KEY` después de revisar Clerk y el rol almacenado en `profiles`.
