import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
import { projects } from "@/content/profile";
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
    "/resume",
    "/contact",
    "/privacy",
    ...projects.map((p) => "/projects/" + p.slug),
  ].map((path) => ({ url: origin + path }));
}
