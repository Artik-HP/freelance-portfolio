import nextEnv from "@next/env";
import { neon } from "@neondatabase/serverless";
import { readFile, writeFile } from "node:fs/promises";

nextEnv.loadEnvConfig(process.cwd(), true, { info() {}, error() {} });
const email = process.argv[2]?.trim().toLowerCase();
if (!email || !process.env.DATABASE_URL) throw new Error("Укажите email существующего владельца и настройте DATABASE_URL. Аккаунты и пароли этот скрипт не создаёт.");
const sql = neon(process.env.DATABASE_URL);
const rows = await sql`SELECT id FROM "user" WHERE lower(email) = ${email}`;
if (rows.length !== 1) throw new Error("Должен существовать ровно один аккаунт с указанным email. Сначала войдите в свой аккаунт или зарегистрируйте его.");
const path = ".env.local";
const previous = await readFile(path, "utf8").catch((error) => { if (error.code === "ENOENT") return ""; throw error; });
const entry = `ADMIN_USER_ID=${rows[0].id}`;
const next = /^ADMIN_USER_ID=.*$/m.test(previous) ? previous.replace(/^ADMIN_USER_ID=.*$/gm, entry) : `${previous.trimEnd()}\n${entry}\n`;
await writeFile(path, next, { mode: 0o600 });
console.log("Аккаунт владельца привязан по ID. Перезапустите локальный сервер. Для Vercel задайте тот же ADMIN_USER_ID отдельно; не публикуйте .env.local.");
