// A small in-memory sliding-window limiter for the two public endpoints that
// cost the owner something: the order form (a message in their Telegram) and
// the estimate assistant (an OpenRouter call).
//
// Honest limits of this design: the counters live in one server instance's
// memory. On a serverless host several instances may run and any of them may
// be recycled, so this stops a script hammering one instance and a visitor
// pressing the button twenty times — not a determined attacker. Pair it with
// the host's own rate limiting (Vercel Firewall) for that; see the README.

const buckets = new Map<string, number[]>();

// Keeps the map from growing without bound when many different addresses
// show up once each.
const MAX_BUCKETS = 2000;

export interface RateResult {
  allowed: boolean;
  /** How long until the oldest hit leaves the window, when not allowed. */
  retryAfterMs: number;
}

export function checkRate(key: string, limit: number, windowMs: number, now = Date.now()): RateResult {
  const fresh = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (fresh.length >= limit) {
    buckets.set(key, fresh);
    return { allowed: false, retryAfterMs: windowMs - (now - fresh[0]) };
  }
  fresh.push(now);
  buckets.set(key, fresh);

  if (buckets.size > MAX_BUCKETS) {
    for (const [k, hits] of buckets) {
      if (hits.every((t) => now - t >= windowMs)) buckets.delete(k);
    }
  }
  return { allowed: true, retryAfterMs: 0 };
}

// "The same request again": a double click or a retry after a slow answer must
// not put two identical messages into the owner's chat. Remembered only after a
// confirmed delivery, so a failed attempt can always be retried.
const delivered = new Map<string, number>();

export function wasDelivered(key: string, windowMs: number, now = Date.now()): boolean {
  const at = delivered.get(key);
  return at !== undefined && now - at < windowMs;
}

export function markDelivered(key: string, now = Date.now()) {
  delivered.set(key, now);
  if (delivered.size > MAX_BUCKETS) {
    const oldest = [...delivered.entries()].sort((a, b) => a[1] - b[1]).slice(0, delivered.size - MAX_BUCKETS / 2);
    for (const [k] of oldest) delivered.delete(k);
  }
}

// Test helper: the limiter is module state, so tests reset it explicitly.
export function resetRateLimits() {
  buckets.clear();
  delivered.clear();
}

// The address the request came from, as the host reports it. On Vercel the
// platform sets x-forwarded-for itself; elsewhere it can be spoofed, which only
// lets a caller dodge their own limit.
export function clientKey(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "local";
}
