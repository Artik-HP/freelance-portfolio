# Authentication

Реальная система аккаунтов: email+пароль и вход через Google/GitHub. Одобрено 2026-09-28 (см. `AGENTS.md`), реализовано поверх ранее полностью статичного сайта.

## Стек

- **Auth.js / NextAuth v5** (`next-auth@5.0.0-beta.32`) — всё ещё помечен как beta в npm (так уже пару лет), но это единственная версия с нормальной поддержкой App Router/Server Components; де-факто стандарт для Next.js.
- **Drizzle ORM** + **`@neondatabase/serverless`** (HTTP-драйвер Neon) + **`@auth/drizzle-adapter`** — хранение пользователей/аккаунтов/сессий в Postgres.
- **`bcrypt-ts`** — хеширование паролей (чистый TS, без нативных биндингов — не ломается на Vercel serverless).
- **`zod` v4** — валидация форм, общая для клиента и сервера (`src/lib/validation/auth.ts`).
- **Сессии — JWT, не database.** Важный нюанс: Credentials-провайдер у Auth.js всегда выдаёт JWT-сессию независимо от настройки `session.strategy` (проверено чтением исходников `@auth/core`) — комбинация `Credentials` + `strategy: "database"` тихо ломается (OAuth получил бы настоящую БД-сессию, а вход по паролю — рабочую куку, которая на следующий же запрос считалась бы невалидной). Поэтому весь проект — на JWT-сессиях (`src/auth.config.ts`); Drizzle-адаптер всё равно нужен для хранения пользователей/аккаунтов при OAuth.

## Как работает регистрация

1. `/register` — форма (`src/components/register-form.tsx`) через React Server Action `registerAction` (`src/lib/actions/auth.ts`) и `useActionState`.
2. Валидация `zod` (`src/lib/validation/auth.ts`): никнейм 3–30 символов (латиница/цифры/`_`), email, пароль от 8 символов с буквой и цифрой, совпадение пароля и повтора.
3. Проверка уникальности никнейма и email (`SELECT`), затем хеш пароля (`bcrypt-ts`, 12 раундов) и `INSERT` — с защитой от гонки (повторная проверка уникального constraint'а БД, не только предварительный `SELECT`).
4. Сразу после успешной регистрации — автоматический вход тем же Credentials-провайдером и редирект на `callbackUrl` (или `/profile`).

## Как работает вход

`/login` → `loginAction` → `signIn("credentials", …)`. Единое сообщение «Неверный email или пароль» для всех случаев: пользователь не найден, аккаунт создан только через OAuth (`passwordHash` пуст), неверный пароль — чтобы форма входа не подсказывала, зарегистрирован ли email на сайте.

## Google OAuth

Провайдер настроен без кастомного `profile()` — стандартный OIDC-профиль Google уже включает `email_verified` в сырых данных, которые Auth.js передаёт колбэкам (см. `src/auth.config.ts`).

**Как создать credentials:**
1. https://console.cloud.google.com/apis/credentials → выбрать/создать проект.
2. Настроить экран согласия (OAuth consent screen), если ещё не настроен.
3. Create Credentials → OAuth client ID → Web application.
4. Authorized redirect URIs — добавить оба адреса в один и тот же client (Google поддерживает несколько URI в одном клиенте):
   - `http://localhost:3000/api/auth/callback/google`
   - `https://<ваш прод-домен>/api/auth/callback/google`
5. Скопировать Client ID/Secret → `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET`.

## GitHub OAuth

**Важная асимметрия с Google:** классическое GitHub OAuth App принимает только **один** callback URL в настройках. Поэтому нужны **два отдельных** OAuth App — для локальной разработки и для продакшена, каждый со своей парой Client ID/Secret.

**Как создать:**
1. https://github.com/settings/developers → OAuth Apps → New OAuth App.
2. Authorization callback URL — один из:
   - Dev-приложение: `http://localhost:3000/api/auth/callback/github`
   - Prod-приложение: `https://<ваш прод-домен>/api/auth/callback/github`
3. Client ID/Secret каждого приложения → `AUTH_GITHUB_ID` / `AUTH_GITHUB_SECRET` (локально — от dev-приложения в `.env.local`, на Vercel — от prod-приложения в переменных окружения проекта).

## Аккаунт-линкинг (важно для безопасности)

Если email, под которым входят через Google/GitHub, уже зарегистрирован (паролем или другим провайдером), Auth.js **по умолчанию отказывает** во входе (ошибка `OAuthAccountNotLinked`) — не создаёт второй аккаунт и не линкует автоматически. Это встроенное поведение `@auth/core` (проверено чтением `handleLoginOrRegister` в исходниках), а не что-то, что реализовано в этом проекте вручную.

Флаг `allowDangerousEmailAccountLinking` **сознательно не включён** ни для одного провайдера: у этого сайта нет верификации email при обычной регистрации, поэтому включение этого флага открыло бы классическую атаку pre-hijacking (кто-то заранее регистрирует чужой email паролем, а настоящий владелец потом «случайно» логинится в чужой аккаунт через Google/GitHub с тем же email).

Сообщение об ошибке на `/login` при `OAuthAccountNotLinked` сейчас общее («Не удалось войти…») — см. `TODO(human)` в `src/lib/oauth-errors.ts`: это единственное место, где более подробная формулировка компромиссно раскрывает, что email уже занят (полезно пользователю, но подтверждает существование аккаунта тому, кто перебирает email).

## Username для OAuth-регистраций

Google/GitHub не отдают «никнейм» в привычном смысле. `src/lib/username.ts` генерирует его сразу в JWT-колбэке при первом входе (не в `events.createUser`, потому что объект `user`, который держит колбэк, не обновляется после отдельного события) — из локальной части email, с ретраями на реальном конфликте уникальности в БД (не через предварительный `SELECT`, чтобы не ловить гонку при одновременной регистрации).

## Переменные окружения

```
DATABASE_URL=            # Neon Postgres connection string
AUTH_SECRET=              # npx auth secret, или openssl rand -base64 32
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=
```

Именно эти названия — не `GOOGLE_CLIENT_ID`/`GITHUB_ID` и т.п.: Auth.js v5 автоматически подхватывает переменные с префиксом `AUTH_<PROVIDER>_ID`/`_SECRET` для соответствующего провайдера. Локально — в `.env.local` (не коммитится), на Vercel — в Project Settings → Environment Variables.

## База пользователей

Таблицы Drizzle (`src/db/schema.ts`), имена и состав колонок продиктованы `@auth/drizzle-adapter`:

- **`user`** — `id`, `username` (уникальный, `NULL` на долю секунды у только что созданного OAuth-пользователя до генерации), `email` (уникальный), `emailVerified`, `passwordHash` (`NULL` для чисто-OAuth аккаунтов), `name`, `image`, `createdAt`, `updatedAt`.
- **`account`** — связка пользователя с OAuth-провайдером (composite PK `provider`+`providerAccountId`); для Credentials-входа строка сюда не пишется — это только про OAuth.
- **`session`**, **`verificationToken`** — созданы для соответствия форме, ожидаемой адаптером, но не используются активно при JWT-стратегии сессий.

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

- «Забыли пароль?» (`/forgot-password`) — честная заглушка: на сайте нет инфраструктуры отправки email, реального восстановления пароля нет.
- Настроек аккаунта («Настройки» из примера меню в ТЗ) нет — не было отдельного требования к содержимому такой страницы, а мёртвая ссылка запрещена `AGENTS.md`.
- `OAuthAccountNotLinked` показывает общее сообщение об ошибке — см. TODO выше.
