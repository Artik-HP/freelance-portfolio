// Minimal GitHub REST client for the catalog. Server-only: it reads the
// optional token from the environment, which must never reach the browser.
//
//   GITHUB_TOKEN     optional, recommended in production. A fine-grained token
//                    with "Public repositories (read-only)" access and no other
//                    permissions. Raises the limit from 60 to 5000 requests an
//                    hour and makes unchanged answers (HTTP 304) free.
//   GITHUB_API_BASE  optional; another API origin. https only, except localhost
//                    (the tests point it at a local stand-in).
//
// Every list is read page by page (Link: rel="next"), so the catalog is not
// cut at the first 100 repositories or releases. Answers are remembered with
// their ETag for the life of the server process and asked for conditionally
// (If-None-Match): an unchanged list costs a 304 and no body.

const DEFAULT_BASE = "https://api.github.com";
const TIMEOUT_MS = 10_000;
const MAX_PAGES = 20;
/** Requests kept in reserve: below this the sync stops and old data stays. */
export const RATE_LIMIT_RESERVE = 5;

export class GitHubError extends Error {
  constructor(
    message: string,
    readonly status: number | null,
    readonly rateLimited = false,
  ) {
    super(message);
    this.name = "GitHubError";
  }
}

export interface RateLimit {
  remaining: number | null;
  limit: number | null;
  resetAt: string | null;
}

export function apiBase(): string {
  const raw = process.env.GITHUB_API_BASE?.trim();
  if (!raw) return DEFAULT_BASE;
  const url = new URL(raw);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol === "https:" || (url.protocol === "http:" && local)) {
    return url.origin + url.pathname.replace(/\/+$/, "");
  }
  throw new GitHubError("GITHUB_API_BASE must be an https origin (http only for localhost).", null);
}

function headers(etag?: string): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-programs-catalog",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) h.Authorization = `Bearer ${token}`;
  if (etag) h["If-None-Match"] = etag;
  return h;
}

interface Remembered {
  etag: string;
  body: unknown;
  next: string | null;
}

// Survives between syncs while the server process is warm; lost on a cold
// start, which only costs one full (non-conditional) read.
const etagCache = new Map<string, Remembered>();

let lastRateLimit: RateLimit = { remaining: null, limit: null, resetAt: null };

export function rateLimit(): RateLimit {
  return lastRateLimit;
}

function readRateLimit(res: Response) {
  const num = (name: string) => {
    const v = res.headers.get(name);
    return v === null || v === "" || Number.isNaN(Number(v)) ? null : Number(v);
  };
  const reset = num("x-ratelimit-reset");
  lastRateLimit = {
    remaining: num("x-ratelimit-remaining"),
    limit: num("x-ratelimit-limit"),
    resetAt: reset === null ? null : new Date(reset * 1000).toISOString(),
  };
}

function nextLink(res: Response): string | null {
  const link = res.headers.get("link");
  if (!link) return null;
  for (const part of link.split(",")) {
    const m = part.match(/<([^>]+)>\s*;\s*rel="next"/);
    if (m) return m[1];
  }
  return null;
}

async function getPage(url: string): Promise<{ body: unknown; next: string | null }> {
  const remembered = etagCache.get(url);
  let res: Response;
  try {
    res = await fetch(url, {
      headers: headers(remembered?.etag),
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    const reason = error instanceof Error ? error.name : "unknown";
    throw new GitHubError(`GitHub is unreachable (${reason}).`, null);
  }
  readRateLimit(res);

  if (res.status === 304 && remembered) return { body: remembered.body, next: remembered.next };
  if (res.status === 403 || res.status === 429) {
    const exhausted = lastRateLimit.remaining === 0 || res.headers.has("retry-after");
    throw new GitHubError(
      exhausted ? "GitHub API rate limit reached." : `GitHub refused the request (${res.status}).`,
      res.status,
      exhausted,
    );
  }
  if (!res.ok) throw new GitHubError(`GitHub answered ${res.status}.`, res.status);

  const body: unknown = await res.json();
  const next = nextLink(res);
  const etag = res.headers.get("etag");
  if (etag) etagCache.set(url, { etag, body, next });
  return { body, next };
}

/** Reads every page of a list endpoint. `path` starts with "/". */
export async function getAll<T>(path: string): Promise<T[]> {
  const items: T[] = [];
  let url: string | null = apiBase() + path;
  for (let page = 0; url && page < MAX_PAGES; page++) {
    const { body, next } = await getPage(url);
    if (!Array.isArray(body)) throw new GitHubError(`Unexpected answer for ${path}.`, null);
    items.push(...(body as T[]));
    // Follow only links that stay on the configured API origin.
    url = next && next.startsWith(apiBase()) ? next : null;
  }
  return items;
}

/** Throws before a sync that would run the hourly limit dry. */
export function ensureBudget(requestsNeeded: number) {
  const { remaining } = lastRateLimit;
  if (remaining !== null && remaining - requestsNeeded < RATE_LIMIT_RESERVE) {
    throw new GitHubError(
      `Not enough GitHub API budget (${remaining} left, ${requestsNeeded} needed).`,
      null,
      true,
    );
  }
}
