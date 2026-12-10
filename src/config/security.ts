const googleAdsHosts = "https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://ad.doubleclick.net https://www.google.com https://google.com https://www.google.com.br";

export function contentSecurityPolicy(nonce: string, development = false, ads = false) {
  const adsHosts = ads ? ` ${googleAdsHosts}` : "";
  return [
    "default-src 'none'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${development ? " 'unsafe-eval'" : ""}`,
    development ? "style-src 'self' 'unsafe-inline'" : `style-src 'self' 'nonce-${nonce}'`,
    "style-src-attr 'none'",
    `img-src 'self'${adsHosts}`,
    "font-src 'self'",
    `connect-src 'self'${adsHosts}${development ? " ws: wss:" : ""}`,
    "object-src 'none'",
    "base-uri 'none'",
    ads ? "frame-src https://td.doubleclick.net https://www.googletagmanager.com" : "frame-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'none'",
  ].join("; ");
}
