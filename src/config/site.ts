export const siteOrigin = (process.env.PAGES_SITE_URL ?? "https://iadonto.com.br").replace(/\/$/, "");
export const homeUrl = `${siteOrigin}/`;
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string) {
  return path.startsWith("/") && !path.startsWith("//") ? `${basePath}${path}` : path;
}

export const allowIndexing = process.env.NODE_ENV === "production"
  && process.env.SITE_INDEXABLE === "true"
  && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
