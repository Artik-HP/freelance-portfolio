import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { count, desc, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { isAdminUser } from "@/lib/admin-access";

// Data Access Layer, per node_modules/next/dist/docs's own authentication
// guide: centralizes the "is anyone allowed to see this" check so every
// caller gets it for free, instead of relying on Proxy/layout checks alone.
export const verifySession = cache(async () => {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session;
});

export const getProfileData = cache(async () => {
  const session = await verifySession();

  const user = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
    columns: { id: true, username: true, email: true, createdAt: true },
  });

  if (!user) redirect("/login");

  return user;
});

export const verifyAdmin = cache(async () => {
  const user = await getProfileData();
  // Check the current server configuration and existing DB account, not a
  // request parameter, a client-side role or a stale JWT role claim.
  if (!isAdminUser(user.id)) redirect("/profile");
  return user;
});

export const getAdminDashboardData = cache(async (page: number) => {
  const owner = await verifyAdmin();
  const pageSize = 20;
  const [{ total }, accounts] = await Promise.all([
    db.select({ total: count() }).from(users).then((rows) => rows[0]),
    db.select({ id: users.id, username: users.username, email: users.email, createdAt: users.createdAt })
      .from(users).orderBy(desc(users.createdAt), desc(users.id))
      .limit(pageSize).offset((page - 1) * pageSize),
  ]);
  return { owner, accounts, total, pageSize };
});
