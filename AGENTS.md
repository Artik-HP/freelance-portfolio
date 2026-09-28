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
- No payments or simulated contact submission for this stage.
  Exception, explicitly approved 2026-09-27: a public AI chat widget is allowed
  (`src/app/api/chat/route.ts`, `src/components/chat-widget.tsx`, `src/lib/chat.ts`) —
  a stateless proxy to a single OpenRouter model. No conversation history is persisted
  server-side (the client resends its own transcript each turn), no accounts, no
  payments handled by this app. `OPENROUTER_API_KEY` stays server-only (`.env.local`,
  never committed, never sent to the client); spending is capped on OpenRouter's own
  dashboard, not in application code.
  Exception, explicitly approved 2026-09-28, scope narrowed 2026-09-28: real user
  accounts and authentication are allowed (Auth.js/NextAuth v5 + Drizzle ORM +
  Neon Postgres — `src/auth.ts`, `src/db/`, `src/app/login`, `src/app/register`,
  `src/app/profile`, `src/proxy.ts`) — email+password only (bcrypt-ts hashed),
  deliberately no Google/GitHub OAuth (dropped by request to avoid needing
  external OAuth-app setup). Sessions are JWT-based, not database-backed (a
  Credentials provider always issues a JWT session regardless of `session.strategy`
  — see the comment in `src/auth.config.ts`). This is a real production feature,
  not a demonstration. No payments are handled by this app. `DATABASE_URL` and
  `AUTH_SECRET` stay server-only (`.env.local`/Vercel env vars, never committed,
  never sent to the client). The marketing pages stay statically generated — no
  server-side `auth()` call in the root layout; the header reads session state
  client-side.
- Preserve keyboard focus, responsive layouts, reduced motion and A4 resume printing.
- SITE_URL is the public HTTPS origin. Until configured, do not advertise localhost to search engines.
- Run npm run lint, npm run typecheck and npm run build after meaningful changes. Update docs/progress.md honestly.
