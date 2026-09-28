import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// NextAuth() builds its handlers at module-evaluation time, so it needs a db
// client synchronously — this can't wait for a per-request env check the way
// api/chat/route.ts does. The fallback URL keeps the import itself safe (e.g.
// during `next build`'s route analysis) when DATABASE_URL is unset; an actual
// query without a real database fails with a plain connection error instead
// of crashing the build.
const sql = neon(process.env.DATABASE_URL ?? "postgresql://user:password@localhost/placeholder");

export const db = drizzle(sql, { schema });
