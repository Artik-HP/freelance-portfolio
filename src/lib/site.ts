// Configure the real public origin before publishing; never index localhost.
export function getSiteUrl(): string | undefined {
  const value = process.env.SITE_URL?.trim();
  if (!value) return undefined;
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.hostname === "localhost" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "SITE_URL must be a public HTTPS origin without a path or credentials.",
    );
  }
  return url.origin;
}
