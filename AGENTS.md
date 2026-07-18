# MedicAI contribution guide

- Use TypeScript, Vue 3 composition API and CSS variables; do not add external workflow tools, Tailwind, Firebase or the Supabase login product.
- Keep medical messaging non-diagnostic: do not prescribe, give doses, promise attention or invent institutions.
- Secrets stay server-side. Run `npm run typecheck`, `npm test` and `npm run build` after changes.
- Demo data must remain visibly marked as demonstration data.
