import type { NextConfig } from "next";
import { allowIndexing, siteOrigin } from "./src/config/site";

const productionHost = new URL(siteOrigin).hostname.replaceAll(".", "\\.");
const pagesExport = process.env.GITHUB_PAGES_BUILD === "true";

// O build indexável é a versão comercial oficial e precisa de um caminho de contratação.
if (allowIndexing && !process.env.WHATSAPP_COMMERCIAL_NUMBER?.trim()) {
  throw new Error("Defina WHATSAPP_COMMERCIAL_NUMBER antes de gerar o build indexável de produção.");
}

const nextConfig: NextConfig = {
  output: pagesExport ? "export" : "standalone",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  env: { GITHUB_PAGES_BUILD: String(pagesExport) },
  poweredByHeader: false,
  images: {
    unoptimized: pagesExport,
    // Somente o logotipo oficial e a foto do banner passam pelo otimizador, sem parâmetros de consulta.
    localPatterns: [
      { pathname: "/assets/logoiadonto.png", search: "" },
      { pathname: "/assets/hero-*", search: "" },
    ],
    formats: ["image/avif", "image/webp"],
    qualities: [80],
  },
  ...(pagesExport ? {} : { async headers() {
    return [
      {
        source: "/:path*",
        ...(allowIndexing ? { missing: [{ type: "host" as const, value: productionHost }] } : {}),
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
        ],
      },
      ...(process.env.NODE_ENV === "production" && process.env.SITE_HSTS_ENABLED === "true"
        && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") ? [{
          source: "/:path*",
          has: [
            { type: "host" as const, value: productionHost },
            { type: "header" as const, key: "x-forwarded-proto", value: "https" },
          ],
          headers: [{ key: "Strict-Transport-Security", value: "max-age=31536000" }],
        }] : []),
    ];
  } }),
};

export default nextConfig;
