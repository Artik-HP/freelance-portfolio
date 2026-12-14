import { revalidatePath, revalidateTag } from "next/cache";
import { GITHUB_CATALOG_TAG } from "@/lib/github/catalog";
import { verifySignature } from "@/lib/github/webhook";

// GitHub webhook → immediate refresh of the programs catalog.
//
// Optional: without it the catalog still refreshes on its own every
// `revalidateSeconds` (src/content/github-catalog.ts). With it a new release,
// repository or star shows up on the next page view.
//
//   GITHUB_WEBHOOK_SECRET  the "Secret" entered in the webhook settings on
//                          GitHub. Server-only. Without it every delivery is
//                          refused: an unsigned endpoint would let anyone make
//                          the site spend its GitHub API budget.
//
// The request body is not trusted for data: a valid delivery only says
// "something changed"; the catalog is then re-read from the GitHub API.

const MAX_BODY = 1_000_000;
const REFRESH_EVENTS = new Set([
  "release",
  "repository",
  "public",
  "push",
  "create",
  "delete",
  "star",
  "installation_repositories",
  "meta",
]);

export async function POST(request: Request) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return Response.json({ ok: false, error: "Webhook is not configured." }, { status: 503 });
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY) return Response.json({ ok: false, error: "Payload too large." }, { status: 413 });
  const body = await request.text();
  if (body.length > MAX_BODY) return Response.json({ ok: false, error: "Payload too large." }, { status: 413 });

  if (!verifySignature(secret, body, request.headers.get("x-hub-signature-256"))) {
    return Response.json({ ok: false, error: "Invalid signature." }, { status: 401 });
  }

  const event = request.headers.get("x-github-event") ?? "";
  if (event === "ping") return Response.json({ ok: true, event, refreshed: false });
  if (!REFRESH_EVENTS.has(event)) return Response.json({ ok: true, event, refreshed: false });

  // expire: 0 — the next visitor gets fresh data instead of the stale copy.
  revalidateTag(GITHUB_CATALOG_TAG, { expire: 0 });
  revalidatePath("/programs", "layout");
  return Response.json({ ok: true, event, refreshed: true });
}
