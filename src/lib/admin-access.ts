import "server-only";

// An immutable, existing database ID is the trust anchor. Registering an email
// address, posting a role field or changing client state never grants access.
export function isAdminUser(userId: string | null | undefined): boolean {
  const ownerId = process.env.ADMIN_USER_ID?.trim();
  return Boolean(ownerId && userId && ownerId === userId);
}
