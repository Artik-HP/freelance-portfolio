# Authentication

Реальная система аккаунтов: регистрация и вход по email и паролю. Одобрено 2026-09-28 (см. `AGENTS.md`), реализовано поверх ранее полностью статичного сайта. Первая версия включала и Google/GitHub OAuth — убрано по просьбе владельца в тот же день, чтобы не требовать создания OAuth-приложений в Google Cloud Console и GitHub; email+пароль оставлен, потому что реальному хранению паролей всё равно нужна база данных, и она уже была готова и проверена (Neon Postgres).

## Стек

- **Auth.js / NextAuth v5** (`next-auth@5.0.0-beta.32`) — всё ещё помечен как beta в npm (так уже пару лет), но это единственная версия с нормальной поддержкой App Router/Server Components.
- **Drizzle ORM** + **`@neondatabase/serverless`** (HTTP-драйвер Neon) — хранение пользователей в Postgres. Без адаптера Auth.js (`@auth/drizzle-adapter`) — он нужен только для OAuth-аккаунтов и линковки, которых здесь больше нет; таблица `user` и все запросы к ней — свой код (`src/db/schema.ts`, `src/lib/actions/auth.ts`, `src/auth.config.ts`).
- **`bcrypt-ts`** — хеширование паролей (чистый TS, без нативных биндингов — не ломается на Vercel serverless).
- **`zod` v4** — валидация форм, общая для клиента и сервера (`src/lib/validation/auth.ts`).
- **Сессии — JWT.** Credentials-провайдер у Auth.js всегда выдаёт JWT-сессию независимо от настройки `session.strategy` (проверено чтением исходников `@auth/core`) — это единственный вариант сессий, который здесь вообще есть.

## Как работает регистрация

1. `/register` — форма (`src/components/register-form.tsx`) через React Server Action `registerAction` (`src/lib/actions/auth.ts`) и `useActionState`.
2. Валидация `zod` (`src/lib/validation/auth.ts`): никнейм 3–30 символов (латиница/цифры/`_`), email, пароль от 8 символов с буквой и цифрой, совпадение пароля и повтора.
3. Проверка уникальности никнейма и email (`SELECT`), затем хеш пароля (`bcrypt-ts`, 12 раундов) и `INSERT` — с защитой от гонки (повторная проверка уникального constraint'а БД на случай одновременной регистрации, не только предварительный `SELECT`).
4. Сразу после успешной регистрации — автоматический вход тем же Credentials-провайдером и редирект на `callbackUrl` (или `/profile`).

## Как работает вход

`/login` → `loginAction` → `signIn("credentials", …)`. Единое сообщение «Неверный email или пароль» для обоих случаев — пользователь не найден и неверный пароль — чтобы форма входа не подсказывала, зарегистрирован ли email на сайте.

## Переменные окружения

```
DATABASE_URL=   # Neon Postgres connection string
AUTH_SECRET=     # npx auth secret, или openssl rand -base64 32
```

Локально — в `.env.local` (не коммитится), на Vercel — в Project Settings → Environment Variables.

## База пользователей

Одна таблица (`src/db/schema.ts`):

- **`user`** — `id`, `username` (уникальный), `email` (уникальный), `passwordHash`, `createdAt`, `updatedAt`. Всё обязательно (`NOT NULL`) — без OAuth пользователь не может существовать без пароля и никнейма.

Миграции — Drizzle Kit (`drizzle.config.ts`):
```powershell
npm run db:generate   # сгенерировать SQL из src/db/schema.ts в drizzle/
npm run db:migrate    # применить к DATABASE_URL
```
Сгенерированные `.sql`-файлы в `drizzle/` коммитятся — это аудируемая история схемы, а не билд-артефакт.

## Как защитить новую страницу

Два уровня, оба нужны (proxy — оптимистичная проверка, серверная — настоящая):

1. Добавить путь в matcher `src/proxy.ts` (`config.matcher`), если нужен редирект до рендера страницы.
2. Внутри самой страницы (`page.tsx`, серверный компонент) вызвать `verifySession()` из `src/lib/dal/user.ts` — она сама редиректит на `/login`, если сессии нет. Пример — `src/app/profile/page.tsx`.

## Известные ограничения

- «Забыли пароль?» (`/forgot-password`) — честная заглушка: на сайте нет инфраструктуры отправки email, реального восстановления пароля нет; предлагается написать на почту через `/contact`.
- Настроек аккаунта («Настройки» из примера меню в исходном ТЗ) нет — не было отдельного требования к содержимому такой страницы, а мёртвая ссылка запрещена `AGENTS.md`.
- Вход только по email и паролю — Google/GitHub сознательно не подключены.
