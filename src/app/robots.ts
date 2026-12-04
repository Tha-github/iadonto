import type { MetadataRoute } from "next";
import { allowIndexing, siteOrigin } from "@/config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    // A página precisa ser rastreável para que o robô leia o noindex da prévia.
    rules: { userAgent: "*", allow: "/" },
    ...(allowIndexing && { sitemap: `${siteOrigin}/sitemap.xml` }),
  };
}
