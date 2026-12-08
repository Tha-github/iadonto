# SEO técnico e conteúdo da IAdonto

## Site para Dentista

A rota `/site-para-dentista` tem canonical, metadados e imagem social próprios. A página responde a buscas sobre criação, preços e prazo de sites odontológicos. O sitemap inclui a rota quando a indexação está habilitada. O JSON-LD descreve a IAdonto, a página, o serviço, a trilha de navegação e as três ofertas de preço fixo em BRL. As sete respostas do FAQ são entregues no HTML, com acordeão nativo.

## Estratégia

A página inicial é renderizada no servidor pelo Next.js, com nonce de segurança por resposta. O HTML tem idioma `pt-BR`, um H1, seções com H2 e subtítulos H3 para listas e etapas. Os links usam destinos reais, inclusive na 404. O acordeão nativo entrega as 15 perguntas e respostas no HTML e funciona sem JavaScript. O comparativo do simulador apresenta os valores em texto, e a ilustração do hero e os ícones decorativos ficam fora da árvore de acessibilidade. O logotipo usa o texto alternativo "IAdonto". A imagem social tem texto alternativo próprio e continua pré-renderizada, assim como o sitemap e o robots.txt.

A página principal apresenta o público, a captação regional, o atendimento administrativo, o agendamento, as entregas, os custos, os limites e os caminhos de demonstração e contratação. O simulador e o relatório de exemplo permanecem identificados como hipotético e ilustrativo. A oferta de criação de sites tem página canônica própria.

## Termos trabalhados

- Inteligência artificial para clínicas odontológicas, nos metadados e na descrição institucional.
- IA para dentistas e IA para consultório odontológico, no FAQ.
- Captação de pacientes odontológicos e agendamento odontológico pelo WhatsApp, no FAQ.
- Atendimento automatizado para dentistas, na seção de funcionalidades.
- Marketing digital para clínicas odontológicas, na seção de presença digital e na descrição do serviço estruturado.

## Metadados e rastreamento

| Campo | Valor |
| --- | --- |
| Title | IAdonto \| IA e captação de pacientes para clínicas odontológicas |
| Description | Inteligência artificial para clínicas odontológicas. A IAdonto combina marketing digital, captação de pacientes e agendamento de avaliações pelo WhatsApp. |
| Canonical | `https://iadonto.com.br` (o Next.js omite a barra da raiz, URL equivalente) |
| Open Graph | `website`, `pt_BR`, nome IAdonto, URL canônica e imagem PNG de 1200 × 630 |
| Compartilhamento no X | `summary_large_image`, título, descrição, imagem e texto alternativo |
| Sitemap | `https://iadonto.com.br/sitemap.xml`, com a página inicial e a página Site para Dentista no build indexável |
| Robots | `https://iadonto.com.br/robots.txt`, com referência ao sitemap no build indexável |
| 404 | Resposta HTTP 404 com mensagem em português, rota de retorno e diretiva `noindex` |

### Ambientes

Defina `SITE_INDEXABLE=true` somente no build de produção servido por `iadonto.com.br`. Recompile após alterar a variável. O padrão é `noindex, nofollow` no HTML e no cabeçalho `X-Robots-Tag`. Prévias da Vercel mantêm esse padrão mesmo com a variável habilitada. Se o build de produção for servido em outro host, a regra de cabeçalho do Next.js ainda envia `noindex`. Verifique se o proxy preserva o host original. A configuração de produção também deve redirecionar permanentemente HTTP e aliases públicos para o endereço HTTPS oficial.

O robots.txt permite rastrear uma prévia pública para que os robôs possam ler o `noindex`. Use autenticação no provedor se a prévia precisar ser privada. [Orientação oficial sobre noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## Dados estruturados

Um único bloco JSON-LD conecta `Organization`, `WebSite`, `WebPage`, `Service` e `Offer` com identificadores estáveis. A oferta usa `UnitPriceSpecification` para a mensalidade em BRL. Anúncios e tarifas da Meta são descritos à parte, como na página. Perfis sociais entram em `sameAs` após configuração oficial. Informações institucionais ausentes ficam omitidas. [Schema.org Service](https://schema.org/Service) · [Schema.org Offer](https://schema.org/Offer) · [Schema.org UnitPriceSpecification](https://schema.org/UnitPriceSpecification)

**FAQPage.** As perguntas e respostas ficam no HTML sem marcação adicional. O Google descontinuou o resultado avançado de FAQ em maio de 2026. [Atualizações do Google Search Central](https://developers.google.com/search/updates)

**llms.txt.** Avaliado como recurso experimental para consumidores que declarem suporte. Ficou fora desta versão para evitar duplicar conteúdo. O Google Search informa que não usa esse arquivo para descoberta ou ranqueamento. [Guia do Google sobre recursos generativos](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## Google Search Console

1. Adicione a propriedade de domínio `iadonto.com.br` e confirme a posse com o registro TXT fornecido pelo Google no DNS. [Adicionar propriedade](https://support.google.com/webmasters/answer/34592)
2. Após publicar o build oficial, confirme que a home responde 200, que o canonical corresponde ao domínio e que o host oficial está sem `noindex`. Em **Sitemaps**, envie `https://iadonto.com.br/sitemap.xml`. [Relatório de sitemaps](https://support.google.com/webmasters/answer/7451001)
3. Inspecione `https://iadonto.com.br/`, execute o teste em tempo real e solicite indexação se a inspeção indicar que a página está apta. Acompanhe a canônica selecionada, a cobertura e as consultas no Search Console. [Inspeção de URL](https://support.google.com/webmasters/answer/9012289)
4. Após o deploy, confira a URL pública no [validador Schema.org](https://validator.schema.org/) e teste o compartilhamento. Use o [guia de dados estruturados do Google](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) para avaliar a elegibilidade de recursos específicos.

## Conteúdo futuro

- Publicar perguntas recorrentes que apareçam no atendimento e na Search Console, quando houver respostas verificadas.
- Acrescentar exemplos de implantação e relatórios apenas com autorização e metodologia documentada.
- Atualizar a descrição de integrações, custos e contratação quando houver mudanças confirmadas na oferta.

## Pendências oficiais

- Confirmar números de WhatsApp comercial e de demonstração, perfis sociais, logotipo e dados institucionais que possam ser divulgados.
- Confirmar as condições de uso do número atual da clínica e a compatibilidade com sistemas odontológicos além do Google Agenda.
- Aprovar a política de privacidade e os termos de uso antes de vinculá-los.
- Verificar a propriedade, os redirecionamentos, os cabeçalhos e o sitemap no ambiente oficial após o deploy.
