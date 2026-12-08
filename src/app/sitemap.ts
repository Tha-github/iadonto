import type { MetadataRoute } from "next";
import { allowIndexing, homeUrl } from "@/config/site";
import { servicePages } from "@/config/service-pages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return allowIndexing ? [{ url: homeUrl }, ...servicePages.map(({ path }) => ({ url: new URL(path, homeUrl).href }))] : [];
}
