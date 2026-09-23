<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Portfolio rules

- Keep the site in Russian, preserve lang="ru" and the existing root-only hydration handling.
- Use the installed Next.js App Router, TypeScript, Tailwind CSS and npm; do not recreate the project.
- Keep personal details, services and case content in src/content. Never invent experience, clients, reviews or results.
- Label educational projects as demonstrations. Link only to existing routes.
- No database, authentication, payments or simulated contact submission for this stage.
- Preserve keyboard focus, responsive layouts, reduced motion and A4 resume printing.
- SITE_URL is the public HTTPS origin. Until configured, do not advertise localhost to search engines.
- Run npm run lint, npm run typecheck and npm run build after meaningful changes. Update docs/progress.md honestly.
