import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  if (!origin) return [];
  return [
    "/",
    "/about",
    "/services",
    "/process",
    "/skills",
    "/automation",
    "/stack",
    "/tools",
    "/experience",
    "/ai-lab",
    "/playground",
    "/code",
    "/now",
    "/shop",
    "/resume",
    "/contact",
    "/privacy",
  ].map((path) => ({ url: origin + path }));
}
