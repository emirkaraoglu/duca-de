import type { MetadataRoute } from "next";
import { site, isLive } from "@/content/site";

// Generated once at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!isLive) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${site.url}/sitemap.xml` };
}
