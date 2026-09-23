import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  const origin = getSiteUrl();
  return origin
    ? {
        rules: { userAgent: "*", allow: "/", disallow: "/demos/" },
        sitemap: origin + "/sitemap.xml",
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
