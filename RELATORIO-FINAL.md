# Relatório final — landing comercial da IAdonto

Data: 29/11/2026. Escopo: auditoria final, correções e preparação para publicação. Nada foi publicado.

## 1. Resumo do projeto

Landing page de página única em Next.js 16.4.6 (App Router, React 19, TypeScript), servidor autônomo (`output: "standalone"`), fonte Manrope local e CSS próprio com tokens, sem bibliotecas de UI. Apresenta a IAdonto para dentistas e clínicas odontológicas: captação regional por anúncios, atendimento administrativo por IA em um WhatsApp exclusivo, agendamento no Google Agenda e relatório mensal pelo WhatsApp. Mensalidade de R$ 997,00, anúncios a partir de R$ 40,00 por dia, tarifas da Meta à parte.

## 2. Funcionalidades implementadas

- Navbar fixa com âncoras, menu mobile nativo (`details`) com Escape e fechamento ao navegar, alternador de tema claro/escuro com persistência em `localStorage` e aplicação antes da primeira pintura.
- Hero centralizado com ilustração odontológica vetorial. O gráfico de cenário foi removido na revisão visual, ver [REVISAO-VISUAL.md](REVISAO-VISUAL.md).
- Seções: desafios da clínica, processo em 7 etapas, funcionalidades, presença digital, demonstração no WhatsApp, relatório mensal de exemplo, simulador financeiro, investimento, FAQ com 15 perguntas e chamada final.
- Simulador com validação de formato brasileiro, faixas, valores zerados e saldo negativo, anúncio por `role="status"`.
- 404 em português com `noindex`, `robots.txt`, `sitemap.xml`, imagem Open Graph, JSON-LD.
- Links de WhatsApp gerados só a partir de números validados. Links institucionais só HTTPS.

## 3. Auditoria visual

**Limitação:** as duas referências visuais originais não estão no workspace nem foram fornecidas nesta etapa. A comparação direta não foi feita. A auditoria avaliou a coerência da identidade implementada (verde-menta sobre branco e verde-noite, Manrope pesada com tracking negativo, linhas finas, poucos raios).

Avaliação: a base já era contida, sem gradientes decorativos, sem ícones por card, sem sombras em superfícies e com raio de 5–8 px. Hierarquia tipográfica, grade de duas colunas e espaçamentos estão consistentes nos dois temas. Os pontos que pareciam genéricos ou inacabados foram tratados:

| Antes | Depois |
| --- | --- |
| Rodapé exibia "Política de privacidade indisponível" e "O WhatsApp comercial ainda não está disponível" | Itens só aparecem quando configurados |
| Links do rodapé sublinhados, em negrito e com 22 px de altura | Texto discreto, sublinhado no hover, alvo de 32 px |
| Mapa de presença digital com filete vertical em cada item, além das linhas de conexão | Itens como lista simples; as conexões permanecem |
| Balão do assistente com borda completa e filete de destaque | Apenas o filete de destaque |
| Animação de entrada no hero | Removida |
| Cabeçalho rolava junto com a página, longa (≈10.000 px no desktop) | Cabeçalho fixo, translúcido onde há suporte, rolagem suave com `prefers-reduced-motion` respeitado |

Capturas por seção foram geradas em 390 e 1440 px nos dois temas, e da página inteira em todas as larguras pedidas. Ficaram na pasta temporária da sessão e não fazem parte do repositório.

## 4. Resultados dos testes

Todos executados no estado final do código.

| Verificação | Comando | Resultado |
| --- | --- | --- |
| Lint | `npm run lint` | 0 erros, 0 avisos |
| Tipos | `npm run typecheck` | Sem erros |
| Unitários | `npm test` | 12/12 aprovados (simulação, projeção, CSP, links, tema, WhatsApp) |
| Build de produção | `npm run build` | Concluído |
| Interface (Playwright, Chromium) | `npm run test:e2e` | 27/27 aprovados |
| Dependências | `npm audit` | 0 vulnerabilidades conhecidas |
| Trava de produção | `SITE_INDEXABLE=true next build` sem WhatsApp | Falha como esperado |

Os testes de interface cobrem: ausência de rolagem horizontal e de erros de console em 320, 375, 390, 430, 768, 1024, 1280, 1440 e 1920 px; alvos interativos ≥ 24 px; alternância e persistência do tema; âncoras da navbar com cabeçalho visível; menu mobile (abrir, Escape com retorno de foco, fechar ao navegar); simulador (cenário de exemplo, tudo zerado com saldo −R$ 997,00, valor negativo e acima de 100% rejeitados, restauração); FAQ exclusivo; textos comerciais obrigatórios; destinos de todos os links; cabeçalhos, nonce da CSP e JSON-LD; 404; robots, sitemap e imagem social; acessibilidade com axe-core (WCAG 2.0/2.1/2.2 A e AA) nos dois temas em 390 e 1440 px e na 404, com 0 violações detectáveis.

**Não executado:** Firefox e WebKit, dispositivos físicos, leitores de tela, Lighthouse (o download foi bloqueado pela política de permissões da sessão), build da imagem Docker (daemon inativo) e qualquer teste no domínio público.

## 5. Métricas efetivamente medidas

Chromium local, cache desativado, mediana de 3 execuções. Detalhes em [PERFORMANCE.md](PERFORMANCE.md).

| Perfil | FCP | LCP | CLS | TBT aprox. |
| --- | --- | --- | --- | --- |
| Mobile 390 px, CPU 4×, 1,6 Mbps, RTT 150 ms | 1.072 ms | 1.072 ms | 0,000 | 665 ms |
| Desktop 1440 px | 112 ms | 112 ms | 0,000 | 0 ms |

Peso: HTML 19,2 KB gzip, JS 139,3 KB, CSS 5,5 KB, fonte 24,3 KB, 11 requisições. Recursos estáticos com `immutable` confirmados.

## 6. Segurança aplicada

- CSP com nonce por resposta e `strict-dynamic`, sem `unsafe-inline` em produção, `default-src 'none'`, bloqueio de frames, objetos, base e formulários. Verificado que o nonce difere entre respostas e corresponde aos scripts.
- `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy: same-origin`, `Permissions-Policy`, `X-Powered-By` removido, HSTS condicionado ao host oficial e ao HTTPS do proxy.
- `noindex` por cabeçalho e meta fora do host oficial ou em build não indexável.
- Sem formulários, cookies, analytics ou chamadas a terceiros. O simulador calcula só no navegador.
- Contêiner sem root, somente leitura, sem capabilities, com limite de memória. Caddy com limites de cabeçalho, corpo e tempo de leitura.

Detalhes em [SECURITY.md](SECURITY.md).

## 7. SEO, GEO e AEO implementados

- Title, description, canonical, Open Graph e cartão do X com imagem 1200×630 e texto alternativo.
- Um H1, H2 por seção, H3 nas listas. FAQ com 15 respostas diretas no HTML, sem JavaScript.
- JSON-LD conectando `Organization`, `WebSite`, `WebPage`, `Service` e `Offer` com `UnitPriceSpecification` de R$ 997/mês e tarifas da Meta descritas como variáveis.
- Para respostas de mecanismos generativos (GEO/AEO): fatos verificáveis em frases autocontidas (preço, verba mínima, tarifas, integração confirmada só com Google Agenda, limites administrativos da IA, ausência de garantia), cenários sempre rotulados como hipotéticos, gráfico com tabela textual.
- Sitemap e robots condicionados ao build oficial.

Detalhes em [SEO.md](SEO.md).

## 8. Problemas corrigidos

**Comerciais**
1. O texto dizia "WhatsApp da sua clínica" no hero, no processo e nas funcionalidades, e "WhatsApp exclusivo da IA" em outra seção. Agora todos falam em WhatsApp exclusivo. A resposta do FAQ "Preciso trocar o WhatsApp da clínica?" foi reescrita com clareza.
2. As tarifas da Meta não eram apresentadas como variáveis. Agora isso aparece no investimento, no FAQ, no simulador e no JSON-LD.
3. A premissa do gráfico do hero omitia a mensalidade. Ela agora lista anúncios, mensalidade, tarifas da Meta e outros custos.
4. O simulador chamava a mensalidade de "custo fixo" e o campo de tarifas não indicava estimativa.
5. "Saiba exatamente o que seu investimento está gerando" virou "Saiba o que seu investimento está gerando", porque parte da receita do relatório é estimada.

**Funcionais e de navegação**
6. A navbar não acompanhava a rolagem; agora é fixa.
7. Sem WhatsApp configurado, a chamada final apontava para `#contato`, que só dizia que o contato estava indisponível. Agora aponta para `#investimento`.
8. Alvos de toque do rodapé tinham 22 px.

**Técnicos**
9. `import` de `headers` no fim de `site-structured-data.tsx` foi movido para o topo.
10. O utilitário `site-origin.ts` não era usado e foi removido com seu teste.
11. Adicionados `output: "standalone"` e o script que copia os recursos estáticos, para hospedagem sem Vercel.
12. O build indexável falha sem `WHATSAPP_COMMERCIAL_NUMBER`.
13. Adicionados Playwright e axe-core com 27 testes de interface e o script `npm run check`.

## 9. Pendências reais

**Bloqueiam o lançamento oficial**
- Número oficial do WhatsApp comercial. Sem ele o build indexável não é gerado.
- Política de privacidade aprovada juridicamente e publicada, com URL cadastrada em `src/config/product.ts`.
- Validar a identidade visual contra as duas referências originais, que não estavam disponíveis nesta auditoria.

**Necessárias antes ou logo após o lançamento**
- Número do WhatsApp de demonstração (sem ele, a seção mostra só a conversa ilustrativa).
- Confirmar o uso do número atual da clínica e a compatibilidade com sistemas além do Google Agenda.
- Confirmar que "sem taxa de implantação" e "sem fidelidade com multa" seguem valendo no contrato.
- Dados institucionais (razão social, CNPJ, contato), perfis sociais oficiais e termos de uso, se houver.
- Construir a imagem Docker e validar o Caddy em homologação.
- DNS, certificado, HSTS, Search Console e monitor de disponibilidade.
- Lighthouse e testes em Safari/iOS e Firefox, depois em dispositivos reais.
- `CLAUDE.md` está vazio.

## 10. Instruções para publicação

O passo a passo está em [DEPLOY.md](DEPLOY.md). Em resumo:

1. `npm ci && npm run check` no commit a publicar.
2. No servidor: `cp deploy/.env.example deploy/.env` e preencher com os valores oficiais (`SITE_INDEXABLE=true`, números de WhatsApp, `IMAGE_TAG`).
3. Apontar `iadonto.com.br` e `www` para o servidor.
4. `docker compose --env-file deploy/.env -f deploy/compose.yaml up -d --build`.
5. Conferir redirecionamentos, certificado e cabeçalhos com `curl -sI`.
6. Habilitar HSTS em um segundo deploy.
7. Verificar o Search Console, enviar o sitemap e ativar o monitor de disponibilidade.
8. Para rollback, voltar `IMAGE_TAG` para a tag anterior e rodar `up -d app` sem `--build`.
