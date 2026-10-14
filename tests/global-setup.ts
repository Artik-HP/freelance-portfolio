import type { Server } from "node:http";
import { startTelegramMock } from "./support/telegram-mock";

// Starts the Telegram stand-in once for the whole run, in the main process, so
// every worker (the suite runs in parallel) talks to the same one. The app under
// test is pointed at it in playwright.config.ts.
export default async function globalSetup() {
  const server: Server = await startTelegramMock();
  return async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  };
}
