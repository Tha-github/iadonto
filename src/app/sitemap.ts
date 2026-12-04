import type { MetadataRoute } from "next";
import { allowIndexing, homeUrl } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return allowIndexing ? [{ url: homeUrl }] : [];
}
