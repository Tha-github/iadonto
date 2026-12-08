# Publicação da landing da IAdonto

Arquitetura independente de Vercel: um servidor Linux com Docker executa dois contêineres.

```
Visitante ──HTTPS──▶ Caddy (TLS automático, redirecionamentos, compressão, logs)
                       └──HTTP interno──▶ Next.js standalone (porta 3000, usuário sem privilégios)
```

Arquivos envolvidos: [Dockerfile](Dockerfile), [.dockerignore](.dockerignore), [deploy/compose.yaml](deploy/compose.yaml), [deploy/Caddyfile](deploy/Caddyfile) e [deploy/.env.example](deploy/.env.example).

> A imagem Docker e o Caddyfile foram escritos, mas **não foram executados** no ambiente de auditoria, porque o daemon do Docker não estava ativo. Faça o primeiro build em homologação antes de apontar o DNS.

## 1. Pré-requisitos

- Servidor Linux com Docker Engine e o plugin Compose, portas 80 e 443 liberadas (TCP e UDP 443 para HTTP/3).
- Acesso ao DNS de `iadonto.com.br`.
- Números oficiais de WhatsApp comercial e de demonstração. Sem o comercial, o build indexável falha de propósito.

## 2. Build

Localmente ou no CI:

```bash
npm ci
npm run check   # lint, tipos, testes unitários, build e testes de interface
```

`npm run build` executa `next build` com `output: "standalone"` e copia `.next/static` e `public` para `.next/standalone`. O servidor resultante roda com `node .next/standalone/server.js`, sem `node_modules` completo.

## 3. Variáveis de ambiente

| Variável | Produção oficial | Homologação | Lida em |
| --- | --- | --- | --- |
| `IMAGE_TAG` | Identificador único da versão | Idem | Compose |
| `SITE_INDEXABLE` | `true` | `false` | Build e execução |
| `SITE_HSTS_ENABLED` | `false` no primeiro deploy, `true` após validar HTTPS | `false` | Build |
| `WHATSAPP_COMMERCIAL_NUMBER` | Obrigatório, só dígitos com DDI | Opcional | Build e execução |
| `WHATSAPP_DEMO_NUMBER` | Opcional | Opcional | Build e execução |

O `next.config.ts`, o `robots.txt` e o `sitemap.xml` são fixados no build. O HTML é gerado a cada requisição. Por isso o Dockerfile aplica os mesmos valores como `ARG` e `ENV`. **Alterou uma variável? Gere uma nova imagem.** Nenhuma variável é segredo; mesmo assim, `deploy/.env` fica fora do controle de versão.

## 4. Primeiro deploy

```bash
git clone <repositório> /opt/iadonto && cd /opt/iadonto
cp deploy/.env.example deploy/.env      # preencher com os valores oficiais
docker compose --env-file deploy/.env -f deploy/compose.yaml up -d --build
docker compose --env-file deploy/.env -f deploy/compose.yaml ps   # app deve ficar "healthy"
```

O otimizador de imagens grava em `/app/.next/cache` (tmpfs) e depende do sharp, cujos binários de Linux musl são copiados no build da imagem. Depois do primeiro deploy, confira:

```bash
curl -s -o /dev/null -w "%{content_type} %{size_download}
" -H "Accept: image/avif" "https://iadonto.com.br/_next/image?url=%2Fassets%2Flogoiadonto.png&w=96&q=80"
```

O resultado esperado é `image/avif` com poucos KB. Se a resposta for `image/png` com cerca de 1,2 MB, o sharp não carregou.

O contêiner da aplicação roda com sistema de arquivos somente leitura, sem capabilities, com `no-new-privileges` e limite de 512 MB. O healthcheck consulta `/robots.txt`.

## 5. Domínio e DNS

| Registro | Nome | Valor |
| --- | --- | --- |
| A | `iadonto.com.br` | IPv4 do servidor |
| AAAA | `iadonto.com.br` | IPv6 do servidor, se houver |
| A/AAAA ou CNAME | `www.iadonto.com.br` | Mesmo servidor |
| TXT | `iadonto.com.br` | Verificação do Google Search Console |
| CAA (opcional) | `iadonto.com.br` | `0 issue "letsencrypt.org"` |

Reduza o TTL para 300 s antes da troca e restaure depois da estabilização.

## 6. HTTPS e redirecionamentos

O Caddy obtém e renova os certificados automaticamente quando o DNS aponta para o servidor. Comportamento configurado:

- `http://` → `https://` com redirecionamento permanente (padrão do Caddy).
- `www.iadonto.com.br/*` → `https://iadonto.com.br/*` com 308.
- Hosts não declarados não recebem certificado nem conteúdo.

Verificação:

```bash
curl -sI http://iadonto.com.br/ | grep -iE "^(HTTP|location)"
curl -sI https://www.iadonto.com.br/qualquer | grep -iE "^(HTTP|location)"
curl -sI https://iadonto.com.br/ | grep -iE "^(HTTP|content-security-policy|x-robots-tag|strict-transport)"
```

### HSTS

1. Confirme certificado válido, cadeia completa e os dois redirecionamentos acima.
2. Defina `SITE_HSTS_ENABLED=true`, gere nova `IMAGE_TAG` e publique.
3. Confirme `Strict-Transport-Security: max-age=31536000` na resposta de `https://iadonto.com.br/`.

O cabeçalho só é emitido quando o host é o oficial e o Caddy informa `X-Forwarded-Proto: https`. O Caddy reescreve esse cabeçalho e ignora o valor enviado pelo visitante. Não inclua `includeSubDomains` nem `preload` sem inventariar os subdomínios.

## 7. Cabeçalhos de segurança

Emitidos pela aplicação e preservados pelo proxy:

| Cabeçalho | Valor |
| --- | --- |
| `Content-Security-Policy` | Nonce por resposta, `strict-dynamic`, `default-src 'none'`, `frame-ancestors 'none'`, `form-action 'none'` |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `same-origin` |
| `Permissions-Policy` | Câmera, microfone, geolocalização, pagamento, USB e Topics desativados |
| `X-Robots-Tag` | `noindex, nofollow` em qualquer host fora do oficial ou em build não indexável |
| `Strict-Transport-Security` | Ver seção 6 |

O Caddy remove `Server` e limita cabeçalhos (16 KB), corpo de requisição (64 KB) e tempo de leitura de cabeçalhos (10 s).

## 8. Cache

| Recurso | Cache-Control | Observação |
| --- | --- | --- |
| HTML (`/`) | `private, no-cache, no-store` | Cada resposta tem um nonce. Não coloque CDN com cache de HTML. |
| `/_next/static/*` | `public, max-age=31536000, immutable` | Nome com hash. Seguro para CDN. |
| `robots.txt`, `sitemap.xml`, `opengraph-image`, `icon.svg` | Definido pelo Next.js | Pré-renderizados no build. |

O Caddy comprime com zstd ou gzip. Se uma CDN for adicionada à frente, ela deve respeitar `Cache-Control`, preservar `Host` e repassar `X-Forwarded-Proto`.

## 9. Google Search Console

1. Adicione a propriedade de domínio `iadonto.com.br` e publique o registro TXT.
2. Depois do deploy indexável, confira: home 200, canonical `https://iadonto.com.br`, ausência de `noindex` no HTML e no cabeçalho.
3. Envie `https://iadonto.com.br/sitemap.xml` em **Sitemaps**.
4. Use **Inspeção de URL** na home e solicite indexação.
5. Valide os dados estruturados em [validator.schema.org](https://validator.schema.org/) e a imagem de compartilhamento.

Detalhes em [SEO.md](SEO.md).

## 10. Monitoramento de disponibilidade

- **Externo:** cadastre um monitor HTTP(S) em um serviço de uptime para `https://iadonto.com.br/` (espera 200 e o texto `IAdonto`) a cada 1 a 5 minutos, com alerta para o canal da equipe. Inclua alerta de expiração do certificado. Nenhum serviço foi contratado ou configurado nesta etapa.
- **Interno:** `docker compose ps` mostra o estado do healthcheck. `restart: unless-stopped` reinicia contêineres após falha ou reboot.
- **Logs:** `docker compose -f deploy/compose.yaml logs -f caddy app`. O Caddy grava acessos em JSON. Defina retenção de logs conforme a política de privacidade aprovada.
- **Desempenho real:** após o lançamento, acompanhe LCP, INP e CLS no relatório de Core Web Vitals do Search Console.

## 11. Atualização

```bash
cd /opt/iadonto
git pull
# Atualize IMAGE_TAG em deploy/.env com um identificador novo (ex.: 2026-12-05-1).
docker compose --env-file deploy/.env -f deploy/compose.yaml up -d --build app
docker compose --env-file deploy/.env -f deploy/compose.yaml ps
curl -sI https://iadonto.com.br/ | head -1
```

Cada versão gera uma imagem com tag própria, e as anteriores ficam disponíveis localmente para rollback. Remova imagens antigas periodicamente, mantendo pelo menos as duas últimas.

## 12. Rollback

```bash
docker image ls iadonto-landing            # identifique a tag anterior
# Ajuste IMAGE_TAG em deploy/.env para a tag anterior.
docker compose --env-file deploy/.env -f deploy/compose.yaml up -d app   # sem --build
```

Como não há banco de dados nem estado persistente na aplicação, o rollback se resume a trocar a imagem. Os certificados ficam no volume `caddy_data` e não são afetados.

## 13. Checklist de lançamento

- [ ] `npm run check` aprovado no commit publicado.
- [ ] WhatsApp comercial oficial definido e testado no link.
- [ ] Política de privacidade aprovada e URL cadastrada em `src/config/product.ts`.
- [ ] DNS apontado, certificado emitido, redirecionamentos conferidos.
- [ ] `SITE_INDEXABLE=true` somente no servidor oficial.
- [ ] Cabeçalhos conferidos com `curl -sI`.
- [ ] HSTS habilitado em um segundo deploy.
- [ ] Search Console verificado e sitemap enviado.
- [ ] Monitor de disponibilidade ativo.
