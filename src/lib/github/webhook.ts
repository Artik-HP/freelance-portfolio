import { createHmac, timingSafeEqual } from "node:crypto";

/** Checks GitHub's X-Hub-Signature-256 header (HMAC-SHA256 of the raw body). */
export function verifySignature(secret: string, body: string, header: string | null): boolean {
  if (!header?.startsWith("sha256=")) return false;
  const expected = Buffer.from("sha256=" + createHmac("sha256", secret).update(body).digest("hex"));
  const received = Buffer.from(header);
  return expected.length === received.length && timingSafeEqual(expected, received);
}
