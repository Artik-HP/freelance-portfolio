<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Portfolio rules

- Russian is the site's main language; keep the existing root-only hydration handling.
  Exception, explicitly approved 2026-12-14 (release 2.0.0): the site also exists in
  Ukrainian and English. Russian stays at the root without a prefix (/projects);
  Ukrainian is /uk/…, English /en/… (`src/i18n/config.ts`). Every page lives under
  `src/app/[lang]`; `src/proxy.ts` rewrites unprefixed URLs to /ru/… and redirects
  /ru/… back to the bare URL. `<html lang>` follows the page's language. Interface
  strings are in `src/content/i18n`, page texts in `src/content/pages`, and the
  shared content keeps all three languages side by side (`Record<Locale, …>`) —
  never let one language say more than another. Internal links go through
  `@/components/locale-link` so they keep the visitor's language. The owner's name
  is «Артём Чайковский» (RU), «Артем Чайковський» (UA), «Artem Chaikovskyi» (EN).
  The AI prompts stay in Russian and are told which language to answer in; the
  Telegram lead message stays in Russian and names the visitor's language. The
  Lumora shop pictures keep their Russian package labels in every language.
  Merged pages redirect permanently (`next.config.ts`): /stack, /tools → /skills;
  /experience, /now → /about; /contact, /estimate → /order (one page with the tabs
  #form, #estimate, #contacts).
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
  Neon Postgres — `src/auth.ts`, `src/db/`, `src/app/[lang]/login`,
  `src/app/[lang]/register`, `src/app/[lang]/profile`, `src/proxy.ts`) — email+password only (bcrypt-ts hashed),
  deliberately no Google/GitHub OAuth (dropped by request to avoid needing
  external OAuth-app setup). Sessions are JWT-based, not database-backed (a
  Credentials provider always issues a JWT session regardless of `session.strategy`
  — see the comment in `src/auth.config.ts`). This is a real production feature,
  not a demonstration. No payments are handled by this app. `DATABASE_URL` and
  `AUTH_SECRET` stay server-only (`.env.local`/Vercel env vars, never committed,
  never sent to the client). The marketing pages stay statically generated — no
  server-side `auth()` call in the root layout; the header reads session state
  client-side.
  Exception, explicitly approved 2026-10-14: a real order form, an AI cost-estimate
  assistant and demo videos (`src/app/[lang]/order` — since 2.0.0 also the assistant, formerly /estimate —
  `src/app/[lang]/demo`, `src/app/api/estimate/route.ts`, `src/lib/actions/lead.ts`,
  `src/lib/leads/`, `src/components/lead-form.tsx`, `order-button.tsx`,
  `estimate-assistant.tsx`, `order-tabs.tsx`).
  A visitor describes a task — by hand, or with the assistant, which asks
  clarifying questions and drafts a brief — ticks a consent box and presses send;
  the request is delivered to the owner through the Telegram Bot API
  (`TELEGRAM_LEADS_BOT_TOKEN`, `TELEGRAM_LEADS_CHAT_ID`: server-only, never
  committed, never sent to the client). The app itself stores nothing: no database
  table, no log of the text, no copy. The UI may say "sent" only after Telegram has
  confirmed the message; when the channel is not configured or fails, the form says
  so and offers the direct contacts — a faked or silent success is still the banned
  "simulated contact submission". The estimate assistant is a second stateless
  OpenRouter proxy under the chat widget's rules and never names a price or a
  deadline (the prompt forbids both; `src/lib/estimate-guard.ts` also enforces it
  for prices in code): the owner prices the brief. The `/demo` videos are scripted scenarios
  on test data (`scripts/demo-video`) and must stay labelled as such until they are
  replaced by real recordings. No payments are handled by this app.
- Program videos (requested 2026-12-27): every curated project has a 30–90 s video
  (`public/video`, `src/components/program-video.tsx`, texts in
  `src/content/program-videos.ts`). Unlike `/demo` they are recordings of the real
  programs on invented test data (`scripts/program-videos`) and are labelled so.
  Never record the owner's working data, keys or paid AI calls. A new project in
  `src/content/portfolio.ts` needs a video too (`tests/program-videos.spec.ts`).
- The /programs catalog (src/lib/github/, src/app/[lang]/programs, src/app/api/github/webhook) is
  generated from the public GitHub API of the account in src/content/github-catalog.ts:
  never hard-code repositories, versions or download links there. GITHUB_TOKEN and
  GITHUB_WEBHOOK_SECRET are server-only. See docs/github-catalog.md.
- Preserve keyboard focus, responsive layouts, reduced motion and A4 resume printing.
- SITE_URL is the public HTTPS origin. Until configured, do not advertise localhost to search engines.
- Run npm run lint, npm run typecheck and npm run build after meaningful changes. Update docs/progress.md honestly.

## Working rules learned the hard way

- Talk to the owner in Russian. Commit messages and docs follow what is already in the repository.
- Merging into `main` publishes the live site: Vercel deploys it to production by itself. Merge only
  when the owner asks for it, the Vercel check is green and the Codex review has arrived and is resolved.
  Pull request #7 was merged seconds after it was opened, before the review was done.
- Check every review comment against the code: fix the real ones, answer the wrong ones with the reason.
- This repository has no test workflow on GitHub. Run `npm run lint`, `npm run typecheck` and `npm test`
  yourself and put the result into the pull request.
- Docs promise only what the code does. The README once described Google and GitHub sign-in that never
  existed. Change README and `docs/INSTRUCTION.md` together with the behaviour, and do not invent
  environment variables.
- One folder, one agent. If Claude Code and Codex work at the same time, the second one uses its own
  `git worktree`. Branches: `claude/…` and `codex/…`.
- Before editing run `git status` and `git fetch`. With uncommitted files do not pull, switch, reset,
  stash or clean, and do not commit them silently: ask the owner whose they are and offer to save them
  on a separate branch. Commit your own work after every finished stage and read the file list first.
- Never commit `.env*` (except `.env.example`), keys, the owner's working data or real requests from visitors.
- Ask the owner first: force push, history rewrite, `npm run db:migrate` against the real database, deleting
  branches, tags, releases or data, paid AI calls. Do not run `npm audit fix --force`.
- Releases: raise `version` in `package.json` and `package-lock.json`, add `docs/releases/vX.Y.Z.md`
  (first line `# Title`), merge, then Actions → Release → Run workflow on `main`. Do not create the tag
  beforehand, the button refuses an existing one. The owner presses it; an agent does so only on their
  direct request in the current session.
