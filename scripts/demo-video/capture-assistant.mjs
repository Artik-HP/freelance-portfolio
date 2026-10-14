// Captures real answers of this site's chat assistant for the /demo video
// "AI-ассистент" (scenes/ai-assistant.js replays them frame by frame).
//
//   npm run dev                      (in another terminal; needs OPENROUTER_API_KEY)
//   node scripts/demo-video/capture-assistant.mjs [baseUrl]
//
// The three questions are asked in one conversation, exactly the way the chat
// widget would send them (the whole transcript every turn, plus the page the
// visitor is on). The answers are written to fixtures/assistant.json together
// with the model name and the date, so the video can say what it is: a replay
// of real answers, not text written by hand. Run it again to re-record; the
// answers differ a little from run to run (temperature 0.4).
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const base = (process.argv[2] ?? "http://127.0.0.1:3000").replace(/\/$/, "");

const QUESTIONS = [
  "Добрый день! Расскажите, чем вы занимаетесь?",
  "Сколько стоит Telegram-бот?",
  "А серверы и домены вы настраиваете?",
];

const history = [];
const turns = [];
for (const question of QUESTIONS) {
  history.push({ role: "user", content: question });
  const res = await fetch(`${base}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: history, page: "/demo" }),
  });
  const data = await res.json();
  if (!res.ok || typeof data.reply !== "string") {
    throw new Error(`Chat API answered ${res.status}: ${JSON.stringify(data)}`);
  }
  history.push({ role: "assistant", content: data.reply });
  turns.push({ question, answer: data.reply });
  console.log(`Q: ${question}\nA: ${data.reply}\n`);
}

const routeSource = await (await import("node:fs/promises")).readFile(
  path.resolve(here, "../../src/lib/openrouter.ts"),
  "utf8",
);
const model = routeSource.match(/OPENROUTER_MODEL\s*=\s*"([^"]+)"/)?.[1] ?? "unknown";

await mkdir(path.join(here, "fixtures"), { recursive: true });
await writeFile(
  path.join(here, "fixtures/assistant.json"),
  JSON.stringify({ model, capturedAt: new Date().toLocaleDateString("sv-SE"), source: `${base}/api/chat`, turns }, null, 2) + "\n",
);
console.log("written scripts/demo-video/fixtures/assistant.json");
