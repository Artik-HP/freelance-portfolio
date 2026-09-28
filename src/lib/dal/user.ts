import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";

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
