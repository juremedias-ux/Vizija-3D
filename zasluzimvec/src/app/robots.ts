import type { MetadataRoute } from "next";
import { INDEXING_ENABLED, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Prototype with demo data: indexing blocked unless ALLOW_INDEXING=true at build time. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: INDEXING_ENABLED ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
