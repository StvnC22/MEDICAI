# Arquitectura

`/api/ai/chat` verifica Clerk, valida Zod, aplica Safety Gate, registra la conversación, ejecuta los agentes necesarios, consulta solo datos de Supabase, valida la respuesta y crea caso/seguimiento. Las funciones usan Node.js y las claves privadas nunca llegan a Vite.

El agente de servicios solo recibe filas recuperadas de `health_services`; el agente de prevención solo recibe filas activas y aprobadas. El modelo no tiene autorización para inventar entidades ni fuentes.
