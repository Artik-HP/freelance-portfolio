import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  timeout: 30000,
  expect: { timeout: 7000 },
  reporter: [["list"], ["html", { open: "never" }]],
  // The Telegram stand-in the order form delivers to (tests/support/telegram-mock.ts).
  globalSetup: "./tests/global-setup.ts",
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }],
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: false,
    timeout: 60000,
    // Variables of the server under test. They win over .env.local, so the tests
    // never reach the real Telegram or the real OpenRouter — whatever keys the
    // developer has locally. The key below is deliberately not a real one: the
    // tests that pass it only exercise request validation, and the assistant's
    // answers are mocked in the browser.
    env: {
      AUTH_SECRET: "portfolio-test-only-session-secret-never-production",
      ADMIN_USER_ID: "portfolio-test-owner-id",
      DATABASE_URL: "postgresql://test:test@localhost/portfolio_test_placeholder",
      TELEGRAM_LEADS_BOT_TOKEN: "test-token",
      TELEGRAM_LEADS_CHAT_ID: "424242",
      TELEGRAM_API_BASE: "http://127.0.0.1:3199",
      OPENROUTER_API_KEY: "test-key-not-real",
    },
  },
});
