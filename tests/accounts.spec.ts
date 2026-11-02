import { test, expect } from "@playwright/test";
import { encode } from "next-auth/jwt";

const secret = "portfolio-test-only-session-secret-never-production";
const cookieName = "authjs.session-token";
async function sessionCookie(id: string, extra: Record<string, unknown> = {}) {
  const token = await encode({ secret, salt: cookieName, token: { id, username: "TestUser", ...extra } });
  return `${cookieName}=${token}`;
}

for (const path of ["/profile", "/admin", "/admin/users"]) {
  for (const rsc of [false, true]) {
    test(`anonymous visitor is redirected from ${path}${rsc ? " (RSC)" : ""}`, async ({ request }) => {
      const response = await request.get(path, { maxRedirects: 0, headers: rsc ? { RSC: "1" } : {} });
      expect([302, 307]).toContain(response.status());
      const target = new URL(response.headers().location, "http://127.0.0.1:3100");
      expect(target.pathname).toBe("/login");
      expect(target.searchParams.get("callbackUrl")).toBe(path);
      expect(await response.text()).not.toContain("Зарегистрированные пользователи");
    });
  }
}

test("ordinary user cannot claim administrator access through email, role, query or headers", async ({ request }) => {
  const Cookie = await sessionCookie("ordinary-test-user", { email: "artik95android@gmail.com", role: "admin" });
  const headers = { Cookie, "x-admin": "true", "x-user-role": "admin" };
  const session = await (await request.get("/api/auth/session", { headers })).json();
  expect(session.user.id).toBe("ordinary-test-user");
  expect(session.user.role).toBe("user");
  for (const RSC of ["0", "1"]) {
    const response = await request.get("/admin?role=admin", { headers: { ...headers, RSC }, maxRedirects: 0 });
    expect([302, 307]).toContain(response.status());
    expect(new URL(response.headers().location, "http://127.0.0.1:3100").pathname).toBe("/profile");
    expect(await response.text()).not.toContain("Зарегистрированные пользователи");
  }
});

test("configured owner ID receives administrator role without trusting email or a role claim", async ({ request }) => {
  const Cookie = await sessionCookie("portfolio-test-owner-id", { email: "different@example.invalid", role: "user" });
  const session = await (await request.get("/api/auth/session", { headers: { Cookie } })).json();
  expect(session.user.role).toBe("admin");
});

test("session update cannot replace a user ID or grant administrator role", async ({ request }) => {
  const Cookie = await sessionCookie("ordinary-test-user");
  const csrfResponse = await request.get("/api/auth/csrf", { headers: { Cookie } });
  const csrf = await csrfResponse.json();
  const csrfCookie = csrfResponse.headers()["set-cookie"].split(";")[0];
  const response = await request.post("/api/auth/session", {
    headers: { Cookie: `${Cookie}; ${csrfCookie}` },
    data: { csrfToken: csrf.csrfToken, data: { id: "portfolio-test-owner-id", role: "admin", user: { id: "portfolio-test-owner-id", role: "admin" } } },
  });
  expect(response.ok()).toBe(true);
  const session = await response.json();
  expect(session.user.id).toBe("ordinary-test-user");
  expect(session.user.role).toBe("user");
});

test("a tampered session cannot open the administrator cabinet", async ({ request }) => {
  const valid = await sessionCookie("portfolio-test-owner-id");
  const parts = valid.slice(cookieName.length + 1).split(".");
  parts[3] = (parts[3][0] === "a" ? "b" : "a") + parts[3].slice(1);
  const response = await request.get("/admin", { headers: { Cookie: `${cookieName}=${parts.join(".")}` }, maxRedirects: 0 });
  expect([302, 307]).toContain(response.status());
  expect(new URL(response.headers().location, "http://127.0.0.1:3100").pathname).toBe("/login");
});

test("ordinary account menu offers its cabinet and logout, without an administrator entry", async ({ page }) => {
  await page.route("**/api/auth/session", (route) => route.fulfill({ json: { user: { id: "ordinary-user", username: "Visitor", email: "visitor@example.invalid", role: "user" }, expires: "2099-01-01T00:00:00.000Z" } }));
  await page.goto("/");
  await page.locator(".account-menu-trigger").click();
  await expect(page.getByRole("menuitem", { name: "Личный кабинет", exact: true })).toHaveAttribute("href", "/profile");
  await expect(page.getByRole("menuitem", { name: "Кабинет администратора" })).toHaveCount(0);
  await expect(page.getByRole("menuitem", { name: "Выйти", exact: true })).toBeVisible();
});

test("administrator menu offers both cabinets and keeps keyboard focus", async ({ page }) => {
  await page.route("**/api/auth/session", (route) => route.fulfill({ json: { user: { id: "portfolio-test-owner-id", username: "Owner", role: "admin" }, expires: "2099-01-01T00:00:00.000Z" } }));
  await page.goto("/");
  const trigger = page.locator(".account-menu-trigger");
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menuitem", { name: "Кабинет администратора" })).toHaveAttribute("href", "/admin");
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});
