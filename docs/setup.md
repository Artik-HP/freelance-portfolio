# Запуск и публикация

Рабочая папка: D:\Projects\freelance-portfolio.

Локально: npm run dev, затем http://localhost:3000. Проверки: npm run lint, npm run typecheck, npm run build. Production-сервер: npm run start после успешной сборки и остановки dev-сервера на том же порту.

Контакты, описание владельца, услуги и кейсы: src/content/profile.ts. Инструкции для Codex: AGENTS.md; Claude Code читает их через CLAUDE.md.

Перед публикацией скопировать .env.example в .env.local и заполнить SITE_URL настоящим HTTPS-адресом сайта без пути. На хостинге указать такую же переменную перед сборкой. После изменения адреса пересобрать сайт. Пока SITE_URL пуст, robots запрещает индексацию, sitemap не содержит адресов, metadata содержит noindex. Демо не включены в sitemap.

Резюме: /resume → «Печать / Сохранить PDF» → выбрать PDF в системном окне печати. Подготовлены стили A4; проверить итоговый файл перед отправкой.

Аутентификация (email/пароль, Google, GitHub): нужны DATABASE_URL (Neon), AUTH_SECRET и пары AUTH_GOOGLE_*/AUTH_GITHUB_* — см. docs/authentication.md.

Публикация и покупка домена не выполнены в рамках этого этапа.
