import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  if (!origin) return [];
  return [
    "/",
    "/projects",
    "/programs",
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
    "/order",
    "/estimate",
    "/demo",
    "/privacy",
  ].map((path) => ({ url: origin + path }));
}
