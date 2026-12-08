# syntax=docker/dockerfile:1

# As variáveis de configuração são lidas no build (robots.txt, sitemap e cabeçalhos)
# e em execução (HTML dinâmico). Use os mesmos valores nas duas etapas.

FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:24-alpine AS build
WORKDIR /app
ARG SITE_INDEXABLE=false
ARG SITE_HSTS_ENABLED=false
ARG WHATSAPP_COMMERCIAL_NUMBER=
ARG WHATSAPP_DEMO_NUMBER=
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    SITE_INDEXABLE=$SITE_INDEXABLE \
    SITE_HSTS_ENABLED=$SITE_HSTS_ENABLED \
    WHATSAPP_COMMERCIAL_NUMBER=$WHATSAPP_COMMERCIAL_NUMBER \
    WHATSAPP_DEMO_NUMBER=$WHATSAPP_DEMO_NUMBER
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:24-alpine AS runner
WORKDIR /app
ARG SITE_INDEXABLE=false
ARG SITE_HSTS_ENABLED=false
ARG WHATSAPP_COMMERCIAL_NUMBER=
ARG WHATSAPP_DEMO_NUMBER=
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    SITE_INDEXABLE=$SITE_INDEXABLE \
    SITE_HSTS_ENABLED=$SITE_HSTS_ENABLED \
    WHATSAPP_COMMERCIAL_NUMBER=$WHATSAPP_COMMERCIAL_NUMBER \
    WHATSAPP_DEMO_NUMBER=$WHATSAPP_DEMO_NUMBER
# O build já copia .next/static e public para dentro de .next/standalone.
COPY --from=build --chown=node:node /app/.next/standalone ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/robots.txt').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"
CMD ["node", "server.js"]
