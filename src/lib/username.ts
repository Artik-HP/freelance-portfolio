import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

// Postgres unique_violation — see https://www.postgresql.org/docs/current/errcodes-appendix.html
const UNIQUE_VIOLATION = "23505";

export function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === UNIQUE_VIOLATION
  );
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "") // strip combining diacritics after NFKD
    .replace(/[^a-z0-9_]/g, "")
    .replace(/_+/g, "_")
    .slice(0, 20);
}

function baseCandidate(email: string, name: string | null | undefined): string {
  const fromEmail = slugify(email.split("@")[0] ?? "");
  if (fromEmail.length >= 3) return fromEmail;
  const fromName = slugify(name ?? "");
  if (fromName.length >= 3) return fromName;
  return "user";
}

export async function isUsernameTaken(username: string): Promise<boolean> {
  const existing = await db.query.users.findFirst({
    where: eq(users.username, username),
    columns: { id: true },
  });
  return existing !== undefined;
}

// Called from the `jwt` callback (src/auth.ts) the moment an OAuth sign-up's
// first token is minted — not from an Auth.js `events` hook, because the
// `user` object callbacks already hold in memory isn't refreshed after an
// event runs, so the very first session would otherwise show no username
// until the next login. Retries on the actual unique constraint rather than
// a check-then-insert SELECT, since a pre-check alone is racy under two
// concurrent sign-ups deriving the same base candidate. Returns the username
// that was actually assigned.
export async function assignGeneratedUsername(
  userId: string,
  email: string,
  name: string | null | undefined,
): Promise<string> {
  const base = baseCandidate(email, name);

  const candidates = [
    base,
    ...Array.from({ length: 5 }, () => `${base}_${Math.floor(10 + Math.random() * 9890)}`),
    `${base}_${crypto.randomUUID().replace(/-/g, "").slice(0, 6)}`,
  ];

  for (const candidate of candidates) {
    const username = candidate.slice(0, 30);
    try {
      await db.update(users).set({ username }).where(eq(users.id, userId));
      return username;
    } catch (error) {
      if (!isUniqueViolation(error)) throw error;
    }
  }

  throw new Error("Не удалось подобрать свободный никнейм.");
}
