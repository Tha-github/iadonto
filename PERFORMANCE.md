# Auditoria de performance da IAdonto

## Site para Dentista, 07/12/2026

Lighthouse 13.5.0, build indexável executado localmente atrás de proxy de teste, uma medição por perfil. A rota reaproveita a Manrope local e o logotipo otimizado. O mockup usa HTML, CSS e SVG. O assistente é a única ilha interativa específica da rota e tem uma fronteira de hidratação própria.

| Perfil | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 94 | 100 | 100 | 100 | 2,456 s | 0 | 225 ms |
| Desktop | 100 | 100 | 100 | 100 | 0,587 s | 0 | 6 ms |

O mobile ficou um ponto abaixo da meta de Performance. LCP e CLS atingiram as metas nas medições locais. INP requer dados de interações em campo. O TBT acima é uma métrica de laboratório.

## Escopo

Build de produção (`output: "standalone"`) servido localmente por `node .next/standalone/server.js`. A auditoria cobriu HTML, CSS, JavaScript, fontes, SVGs, cache e as interações do tema, FAQ e simulador. Latência, compressão e protocolo do ambiente público dependem de validação após o deploy ([DEPLOY.md](DEPLOY.md)).

## Medições de laboratório (29/11/2026)

Chromium 1.65 via Playwright, cache desativado, mediana de três carregamentos. LCP e CLS medidos por `PerformanceObserver`. O "TBT aproximado" soma o excesso acima de 50 ms das tarefas longas durante todo o carregamento, por isso não é idêntico ao TBT do Lighthouse. O Lighthouse não foi executado nesta etapa.

| Perfil | TTFB | FCP | LCP | CLS | TBT aprox. | Load |
| --- | --- | --- | --- | --- | --- | --- |
| Mobile 390 px, CPU 4×, 1,6 Mbps, RTT 150 ms | 152 ms | 976 ms | 976 ms | 0,000 | 433 ms | 1.653 ms |
| Desktop 1440 px, sem limitação | 15 ms | 120 ms | 120 ms | 0,000 | 0 ms | 136 ms |

Transferência por carregamento: HTML 24,8 KB (gzip), JavaScript 140,4 KB, CSS 9,8 KB, fonte 24,3 KB, logotipo 1,4 KB, 12 requisições. Medição de 30/11/2026, após a reformulação visual. Na revisão de 29/11, o mobile registrava FCP/LCP de 800 ms e TBT aproximado de 306 ms. O HTML e o CSS cresceram com a nova composição. As variações de TBT entre execuções locais são grandes; confirme com dados de campo.

## Achados e correções

- O ícone é SVG local e anunciado nos metadados.
- O gráfico do hero foi removido, com seu componente, dados e estilos. A ilustração odontológica é SVG inline (menos de 3 KB) com proporção fixa. O comparativo do simulador usa SVG e CSS local. A imagem social é estática e fica fora do carregamento inicial.
- O logotipo oficial é um PNG de 5000 × 5000 px e 1,2 MB. Ele passa pelo otimizador do Next.js, restrito a esse caminho e à qualidade 80, e chega ao navegador com cerca de 1,4 KB em AVIF (96 px). O `prepare-standalone.mjs` copia os binários nativos do sharp para o servidor autônomo. Sem eles, o otimizador devolvia o arquivo original.
- A Manrope é WOFF2 variável local, com um arquivo e preload. O texto aparece com a fonte de fallback enquanto o arquivo chega.
- O conteúdo editorial é renderizado no servidor. O simulador, o menu mobile e o alternador de tema são as únicas ilhas cliente. O FAQ usa `details` e `summary` nativos.
- A animação de entrada do hero foi removida. O cabeçalho fixo usa `backdrop-filter` apenas quando suportado.
- O HTML com nonce usa `no-store`. Os recursos de `/_next/static` usam `public, max-age=31536000, immutable`, confirmado por requisição.

## Riscos residuais e produção

- O JavaScript é majoritariamente o runtime do React e do Next.js. Em CPU limitada, a hidratação gera tarefas longas. Se o INP de campo ficar acima de 200 ms, avaliar reduzir as ilhas cliente.
- O `no-store` do HTML impede cache compartilhado e pode impedir o back/forward cache.
- Conferir zstd/gzip, HTTP/2 ou HTTP/3 e latência no Caddy publicado.
- Repetir as medições no domínio e acompanhar LCP, INP e CLS no percentil 75 do Search Console quando houver amostra suficiente. [Web Vitals](https://web.dev/articles/vitals)
