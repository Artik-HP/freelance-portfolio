# Портфолио Artem

Русскоязычный сайт-портфолио веб-разработчика на Next.js App Router, React и TypeScript. Тёмная дизайн-система, честный контент (никаких выдуманных проектов, клиентов или опыта), ссылки на реальные внешние проекты (не демо) и командная палитра для быстрой навигации.

## Стек

- **Next.js 16** (App Router, Turbopack) — маршрутизация и сборка
- **React 19**, **TypeScript** — компоненты и типы
- Собственный CSS на переменных (`src/app/globals.css`) поверх Tailwind v4 — токены темы, без готовой UI-библиотеки
- **Geist Sans / Geist Mono** (`next/font/google`) — основной и моноширинный шрифты
- **Playwright** — автотесты (адаптивность, отсутствие переполнения на всех страницах)
- **Auth.js v5 + Drizzle ORM + Neon Postgres** — реальные аккаунты (email/пароль и Google/GitHub), см. [`docs/authentication.md`](docs/authentication.md)
- Два внешних вызова помимо аутентификации: чат-виджет пересылает сообщения модели через OpenRouter (`src/app/api/chat/route.ts`), Vercel Analytics считает посещения — оба честно описаны на `/privacy`

## Страницы сайта

| Раздел | Маршрут | Содержимое |
| --- | --- | --- |
| Главная | `/` | Hero, бегущая строка технологий, статистика, проекты, услуги, подход к работе, AI-тизер, контакты |
| О себе | `/about` | Расширенная версия «about» из резюме |
| Услуги | `/services` | Три услуги с описанием подхода |
| Процесс работы | `/process` | Три этапа сотрудничества подробно |
| Навыки | `/skills` | Матрица навыков по категориям (без выдуманных процентов) |
| Автоматизация и AI | `/automation` | Node.js, Telegram-боты, AI-агенты — направление помимо фронтенда |
| Карта стека | `/stack` | Визуальная схема-созвездие технологий вместо списка логотипов |
| Инструменты | `/tools` | Реальное окружение разработки (Git, GitHub, Vercel, Playwright, Codex, Claude Code) |
| Опыт | `/experience` | Честный путь без выдуманных дат и работодателей |
| AI Lab | `/ai-lab` | Как AI-инструменты реально встроены в процесс, плюс честный разбор чат-виджета |
| Playground | `/playground` | Четыре по-настоящему работающих UI-эксперимента |
| Код | `/code` | Два настоящих фрагмента кода из этого репозитория с разбором |
| Сейчас | `/now` | Текущий фокус в духе «/now»-страниц |
| Резюме | `/resume` | Полное резюме на сайте — навыки, путь, реальные проекты; PDF — опция внизу страницы |
| Контакты | `/contact` | Email, GitHub, Freelancehunt, честная заметка про форму |
| Политика конфиденциальности | `/privacy` | Что сайт делает с данными (и чего не делает) |
| Вход | `/login` | Email/пароль + Google/GitHub |
| Регистрация | `/register` | Email/пароль + быстрая регистрация через Google/GitHub |
| Профиль | `/profile` | Только для авторизованных: аватар, никнейм, email, дата регистрации, способ входа |
| Забыли пароль? | `/forgot-password` | Честная заглушка — восстановления пароля по email пока нет |

Разделы **Blog**, **8–12 придуманных проектов** и **форма с фейковым «успешно отправлено»** из первоначального большого брифа сознательно не реализованы — они требовали выдуманного контента, что запрещено `AGENTS.md` («never invent experience, clients, reviews or results»). Вместо этого добавлены честные эквиваленты (Playground с реальным кодом, Код со снипетами, AI Lab с честным разбором процесса). Три учебных demo-проекта (калькулятор клининга, каталог мебели, панель заявок), раньше жившие на `/demos/*` и `/projects/*`, были позже удалены владельцем и заменены ссылками на его реальные внешние проекты — см. раздел «Реальные проекты» ниже.

## Возможности

- Тёмная дизайн-система на CSS-переменных: поверхности, текст, акценты, радиусы, длительности анимаций (`:root` в `globals.css`)
- Командная палитра **⌘K / Ctrl+K** — поиск и переход по всем страницам с клавиатуры (`src/components/command-palette.tsx`)
- Плавное появление секций при скролле через `IntersectionObserver`, отключается при `prefers-reduced-motion` (`src/components/reveal.tsx`)
- Мягкое свечение, следующее за курсором мышью — выключается на тач-устройствах и при `prefers-reduced-motion` (`src/components/cursor-glow.tsx`)
- Чат-виджет с языковой моделью через OpenRouter, доступен на любой странице (`src/components/chat-widget.tsx`, `src/app/api/chat/route.ts`)
- Реальные интерактивные эксперименты на `/playground`: магнитная кнопка, свечение за курсором, 3D-наклон карточки, генератор градиентов с копированием CSS
- Печать резюме через системный диалог браузера, отдельные стили `@media print`

## Установка

```powershell
npm install
```

## Разработка

```powershell
npm run dev
```

Сайт: http://localhost:3000.

## Сборка

```powershell
npm run build
npm run start
```

## Где менять свои данные

Весь личный контент централизован в **`src/content/profile.ts`** — это единственное место, где нужно менять текст:

| Что | Поле в `profile.ts` |
| --- | --- |
| Имя, заголовок, «about», навыки, языки | `profile.about`, `profile.skills`, `profile.languages`, `profile.title` |
| Email | `profile.email` |
| GitHub | `profile.github` |
| Freelancehunt | `profile.freelance` |
| Услуги на главной и `/services` | `services` |
| Этапы процесса на главной и `/process` | `process` |
| Матрица навыков `/skills` | `skills` |
| Инструменты `/tools` | `tools` |
| Узлы карты стека `/stack` | `stack` |
| Пункты страницы опыта `/experience` | `experience` |
| Текст страницы `/now` | `now` |
| Навыки для страницы `/automation` | `automation`, `automationSkills` |
| Группы навыков для `/resume` | `resumeSkillGroups` |
| Реальные внешние проекты (GitHub-ссылки) | `externalProjects` |

Дополнительно:

- **Резюме** (`src/app/resume/page.tsx`) и **PDF** (`public/resume.pdf`) — резюме на экране собирается из `profile.ts` автоматически; PDF-файл нужно обновлять отдельно.
- **Навигация** (шапка и подвал) — `src/components/header.tsx`. Если добавляете/убираете страницу, обновите список там же и в `src/components/command-palette.tsx` (список команд) и `src/app/sitemap.ts` (SEO).
- **Код на странице `/code`** — фрагменты захардкожены в `src/app/code/page.tsx` как строки, взятые из реального кода этого репозитория (`cursor-glow.tsx`, `api/chat/route.ts`); при изменении исходников обновляйте их вручную, чтобы они оставались настоящими.
- **SITE_URL** — переменная окружения для продакшен-домена, см. `.env.example` и раздел «Публикация» ниже.
- **OPENROUTER_API_KEY** — ключ для виджета чата (`src/app/api/chat/route.ts`), см. `.env.example`. Локально — в `.env.local` (не коммитится), на проде — в переменных окружения Vercel (раздел «Публикация» ниже). Лимит трат настраивается на самом ключе на openrouter.ai/keys — приложение не ограничивает расходы само.
- **Аутентификация** (`DATABASE_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_ID/SECRET`, `AUTH_GITHUB_ID/SECRET`) — см. `.env.example` и подробный разбор в [`docs/authentication.md`](docs/authentication.md).

Никакой другой файл не нужно трогать, чтобы обновить личные данные.

## Структура проекта

```
src/
  app/
    <раздел>/page.tsx   — по одному файлу на маршрут (см. таблицу страниц выше)
    layout.tsx          — корневой layout, шрифты, метаданные, SessionProvider
    globals.css         — вся дизайн-система: токены, компоненты, адаптивность, печать
    sitemap.ts, robots.ts
    api/auth/[...nextauth]/route.ts   — Auth.js route handler
  components/
    header.tsx           — Header (навигация, active-состояние, аккаунт) и Footer (сайтмап)
    account-menu.tsx      — выпадающее меню аккаунта в шапке
    login-form.tsx, register-form.tsx, oauth-buttons.tsx  — формы аутентификации
    command-palette.tsx   — ⌘K навигация
    reveal.tsx             — появление секций при скролле
    cursor-glow.tsx         — свечение за курсором
    chat-widget.tsx, resume-icons.tsx  — чат-виджет и иконки для резюме
    contact.tsx, copy-email-button.tsx — контактный блок и копирование email
    playground-experiments.tsx          — интерактивные виджеты /playground
    print-button.tsx                    — кнопка печати резюме
  content/
    profile.ts   — единственный источник личных данных (см. таблицу выше)
  db/
    schema.ts, index.ts   — таблицы Drizzle и клиент Neon
  lib/
    site.ts             — валидация SITE_URL
    validation/auth.ts  — zod-схемы регистрации/входа
    actions/auth.ts     — Server Actions регистрации/входа/выхода
    dal/user.ts          — проверка сессии и данные профиля
    username.ts           — генератор никнейма для OAuth-регистраций
    oauth-errors.ts        — тексты ошибок OAuth-входа
  auth.ts, auth.config.ts   — конфигурация Auth.js
  proxy.ts                    — защита /profile (Next.js 16: не middleware.ts)
tests/
  portfolio.spec.ts    — отсутствие переполнения на всех страницах портфолио на 375/768/1440 px
```

## Реальные проекты

Вместо трёх учебных demo-приложений сайт ссылается на реальные, самостоятельно работающие проекты владельца — список в `externalProjects` (`src/content/profile.ts`), карточки на главной странице и в резюме. Каждый — отдельный внешний GitHub-репозиторий, не встроенное демо на этом сайте.

## Проверки

При первом запуске тестов установить Chromium:

```powershell
npx playwright install chromium
npm run lint
npm run typecheck
npm run test
```

npm run test сначала выполняет production build, затем запускает Playwright. Тестовый сервер автоматически поднимается на http://127.0.0.1:3100 и останавливается после тестов. Порт 3100 должен быть свободен. Сайт на 3000 не останавливается. npm run build и npm run start доступны отдельно.

Тесты покрывают отсутствие горизонтального переполнения на всех страницах портфолио и 404 на 375/768/1440 px (`portfolio.spec.ts`).

Отчёт: npx playwright show-report. Файлы отчёта игнорируются Git и ESLint.

## Данные и ограничения

Реальные аккаунты пользователей хранятся в Neon Postgres (email, никнейм, хеш пароля через bcrypt-ts или связанный OAuth-аккаунт) — подробности в [`docs/authentication.md`](docs/authentication.md). Помимо этого сайт не хранит пользовательские данные постоянно: у чат-виджета нет истории на сервере (живёт только в открытой вкладке), localStorage-демо на сайте больше нет.

Тесты выполняются в Chromium; Firefox, Safari и реальные телефоны отдельно не проверялись.

## Содержимое и публикация

Имя, контакты, услуги и кейсы: src/content/profile.ts (подробная таблица — см. «Где менять свои данные» выше). Общие правила: AGENTS.md; CLAUDE.md ссылается на него.

Для публикации указать реальный HTTPS-адрес без пути в SITE_URL (см. .env.example) и пересобрать. Пока адрес не задан, индексация закрыта и sitemap пуст.

Резюме: /resume, кнопка «Печать / Сохранить PDF» → выбрать PDF в системном окне печати. Стили печати проверены эмуляцией печатной страницы: контент начинается от верхнего края A4, меню и кнопка печати скрыты, помещается на одну страницу.

## Публикация: GitHub + Vercel

Перед первым пушем убедиться, что все файлы сайта отслеживаются Git (`git status` не должен показывать как untracked папку `tests` и файл `playwright.config.ts`). Добавить их и закоммитить перед публикацией.

1. **Репозиторий на GitHub.** Создать пустой репозиторий на github.com (без README/лицензии, чтобы не было конфликта). Локально:
   ```powershell
   git remote add origin https://github.com/<username>/<repo>.git
   git branch -M main
   git push -u origin main
   ```
2. **Импорт в Vercel.** На vercel.com → Add New → Project → выбрать импортированный GitHub-репозиторий. Framework Preset определится как Next.js автоматически, команды сборки менять не нужно.
3. **Переменные окружения.** В Project Settings → Environment Variables добавить `SITE_URL` со значением реального адреса (например, `https://имя-проекта.vercel.app` или домен из шага 5) для окружения Production (и, при необходимости, Preview). Без этого шага индексация останется закрытой и sitemap — пустым на проде. Туда же добавить `OPENROUTER_API_KEY` (тот же ключ, что и в локальном `.env.local`) — без него виджет чата на проде будет отвечать ошибкой «не настроен ключ API». Для аутентификации добавить `DATABASE_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_ID`/`AUTH_GOOGLE_SECRET`, `AUTH_GITHUB_ID`/`AUTH_GITHUB_SECRET` — прод-значения OAuth-приложений отличаются от локальных (см. [`docs/authentication.md`](docs/authentication.md) про отдельное GitHub OAuth App для прода).
4. **Деплой.** Нажать Deploy. После первого деплоя и любого изменения SITE_URL нужен новый деплой (Vercel → Deployments → Redeploy), чтобы metadata, robots и sitemap пересобрались с новым адресом.
5. **Подключение домена (опционально).** Project Settings → Domains → добавить свой домен, настроить DNS по инструкции Vercel (обычно CNAME/A-запись у регистратора). Покупка домена в задачи этого этапа не входит и выполняется владельцем самостоятельно.
6. **Откат к предыдущей версии.** Vercel → Deployments → найти рабочий предыдущий деплой → меню «⋯» → Promote to Production. Откат мгновенный и не требует нового git-пуша; при необходимости откатить и код — `git revert` нужного коммита и пуш в main.
