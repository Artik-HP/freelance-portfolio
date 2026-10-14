import { createServer, type Server } from "node:http";

// A stand-in for api.telegram.org used by the tests: the app under test is told
// (TELEGRAM_API_BASE in playwright.config.ts) to send its "new request" messages
// here instead of to the real Telegram, and the tests read back what arrived.
//
//   POST /bot<token>/sendMessage   records { token, chat_id, text }, answers like Telegram
//   GET  /_messages                everything recorded so far, oldest first
//
// A message whose text contains FAIL_MARKER is refused the way Telegram refuses
// (HTTP 400, ok: false), so the failure path can be driven from the browser.
export const MOCK_PORT = 3199;
export const MOCK_BASE = `http://127.0.0.1:${MOCK_PORT}`;
export const FAIL_MARKER = "[[telegram-refuses]]";

export interface RecordedMessage {
  token: string;
  chat_id: string;
  text: string;
}

export function startTelegramMock(): Promise<Server> {
  const messages: RecordedMessage[] = [];
  const server = createServer((req, res) => {
    const json = (status: number, body: unknown) => {
      res.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(body));
    };
    if (req.method === "GET" && req.url === "/_messages") return json(200, messages);

    const match = req.method === "POST" ? req.url?.match(/^\/bot([^/]+)\/sendMessage$/) : null;
    if (!match) return json(404, { ok: false, error_code: 404, description: "Not Found" });

    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", () => {
      let body: { chat_id?: unknown; text?: unknown } = {};
      try {
        body = JSON.parse(raw);
      } catch {
        return json(400, { ok: false, error_code: 400, description: "Bad Request: invalid JSON" });
      }
      const text = String(body.text ?? "");
      if (text.includes(FAIL_MARKER)) return json(400, { ok: false, error_code: 400, description: "Bad Request: refused" });
      messages.push({ token: match[1], chat_id: String(body.chat_id ?? ""), text });
      json(200, { ok: true, result: { message_id: messages.length } });
    });
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(MOCK_PORT, "127.0.0.1", () => resolve(server));
  });
}

export async function recordedMessages(): Promise<RecordedMessage[]> {
  const res = await fetch(`${MOCK_BASE}/_messages`);
  return (await res.json()) as RecordedMessage[];
}
