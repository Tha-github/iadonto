# Auditoria de segurança e privacidade

## Escopo e achados

A revisão abrangeu rotas, componentes, HTML, configuração do Next.js, referências a variáveis de ambiente, manifesto e lockfile, links, entradas do simulador e recursos carregados pelo navegador. `CLAUDE.md` está vazio. `AGENTS.md` traz apenas a orientação de consultar a documentação local do Next.js 16. A configuração de hospedagem própria está em [DEPLOY.md](DEPLOY.md).

| Área | Achado e tratamento |
| --- | --- |
| XSS e injeção | A CSP anterior restringia enquadramento, objetos, base e formulários, mas não scripts. A política atual usa nonce por resposta, `strict-dynamic` e bloqueio de atributos de estilo. Os gráficos passaram a usar geometria SVG e CSS local. O bootstrap do tema usa texto fixo e o JSON-LD escapa `<` antes de entrar no HTML. |
| Destinos e redirecionamento | A landing usa âncoras internas e links de configuração. O WhatsApp usa host fixo e validação do número internacional. Perfis e documentos passam por validação de URL HTTPS absoluta sem credenciais. A revisão não identificou rota de redirecionamento controlada pelo visitante. |
| Entradas e abuso | Os campos numéricos do simulador validam formato, faixas e valores finitos. A landing não tem formulários de envio, API de coleta ou autenticação. Controles de submissão no servidor, limitação de requisições de formulário e antispam não se aplicam ao fluxo atual. |
| Segredos | Arquivos `.env*` ficam ignorados, com exceção do exemplo sem credenciais. As variáveis usadas pela landing são flags de implantação e números públicos de contato, quando configurados. Nenhuma credencial foi identificada nos arquivos versionáveis inspecionados. |
| Dependências | O `npm audit --json` consultou o registro e retornou zero vulnerabilidades conhecidas na árvore instalada, incluindo dependências de desenvolvimento. |

## Cabeçalhos

- **Content-Security-Policy** nos documentos. A política parte de `default-src 'none'`, permite scripts do Next.js com nonce e `strict-dynamic`, folhas de estilo e fontes próprias, imagens locais e conexões de mesma origem. Bloqueia objetos, frames, incorporação, alteração de base, envio de formulários e estilos em atributos. O modo de desenvolvimento permite avaliação de código, WebSockets e elementos de estilo injetados pelo recarregamento do Turbopack. [CSP no Next.js](https://nextjs.org/docs/app/guides/content-security-policy)
- **X-Frame-Options: DENY** complementa `frame-ancestors 'none'`. **X-Content-Type-Options: nosniff** bloqueia a inferência de tipos. **Referrer-Policy: same-origin** evita levar a URL de origem ao WhatsApp e a outros destinos externos.
- **Permissions-Policy** desativa câmera, microfone, geolocalização, pagamentos, USB e Topics nos navegadores que reconhecem essas diretivas. O cabeçalho de identificação do Next.js está desativado.
- **Strict-Transport-Security** está preparado, com habilitação por `SITE_HSTS_ENABLED=true` em build de produção, host oficial e indicação HTTPS do ingresso. O domínio não resolveu no ambiente de auditoria, inclusive na tentativa com acesso de rede autorizado, então o cabeçalho permanece desativado. Após verificar certificado, cadeia TLS e redirecionamento HTTP, garantir que o ingresso sobrescreve `X-Forwarded-Proto` e testar o cabeçalho na resposta pública. A configuração inicial cobre apenas o host oficial, por um ano. [Referência de HSTS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security)

## Privacidade e estrutura do aviso

Em `/site-para-dentista`, o assistente pede informações comerciais da clínica. As respostas ficam em memória até o visitante enviar a mensagem pelo link de WhatsApp ou sair da página. Campos livres têm limites, texto normalizado e renderização por React. A mensagem é codificada com `URLSearchParams` e só pode apontar para o número comercial configurado no host `wa.me`. O aviso jurídico deverá abranger o tratamento dos pedidos de orçamento recebidos por WhatsApp.

Na expansão, a dependência transitiva de desenvolvimento `minimatch` passou de 11.0.9 a 11.0.11. A reauditoria com `npm audit` retornou zero alertas conhecidos. [Advisory GHSA-3924-r96c-gp9w](https://github.com/advisories/GHSA-3924-r96c-gp9w)

A inspeção do código e a sessão local não identificaram cookies, analytics, pixels, embeds externos ou coleta de dados clínicos. O simulador mantém os valores em memória no navegador. A preferência de tema usa somente `localStorage` na chave `iadonto-theme`, que pode ser removida limpando os dados do site. A sessão auditada não realizou requisições externas durante o uso do simulador. Como não há mecanismo de rastreamento não essencial na implementação auditada, não foi inserido um controle de consentimento.

Estrutura de trabalho para o aviso de privacidade, sujeita a aprovação jurídica:

| Seção do aviso | Fatos disponíveis e pontos a confirmar |
| --- | --- |
| Responsável e abrangência | A landing apresenta a IAdonto. Confirmar razão social, identificação e canal oficial de privacidade. O escopo desta revisão é a landing comercial. |
| Dados e finalidades | A preferência local lembra o tema escolhido. Os números do simulador servem para o cálculo exibido no navegador. Confirmar com o provedor quais dados técnicos de acesso ficam em logs e as respectivas finalidades. |
| Destinos externos | Canais de WhatsApp, se configurados, são abertos por ação do visitante. Confirmar responsabilidades e práticas aplicáveis às conversas nos canais oficiais. |
| Bases legais, retenção e operadores | Validar hipóteses legais, prazos de retenção de logs e contatos, prestadores, compartilhamentos e eventuais transferências internacionais. |
| Direitos dos titulares | Definir canal, responsável pelo atendimento, procedimento e prazos antes de publicar o texto. |
| Revisão e publicação | Aprovar a redação, registrar a data de vigência e cadastrar a URL oficial no rodapé. [Guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf) |

## Validação e riscos residuais

No Chromium, duas respostas HTML receberam nonces distintos. Tema, recarga, FAQ, simulador e 404 funcionaram com a política em execução e sem violações CSP observadas. A sessão não recebeu cookies e não iniciou requisições ao editar entradas. Lint, verificação de tipos, testes unitários, build e testes de interface com Playwright foram executados. Os testes de interface conferem a correspondência entre o nonce da CSP e os scripts do HTML, nonces distintos por resposta, cabeçalhos e a 404. O axe-core não encontrou violações WCAG A/AA detectáveis nos temas claro e escuro, em 390 e 1440 px.

O build indexável falha sem `WHATSAPP_COMMERCIAL_NUMBER`, para que a versão oficial não seja publicada sem caminho de contratação. Em produção, revisar os cabeçalhos na CDN, preservar os cabeçalhos do Next.js e evitar cache compartilhado de HTML com nonce. A configuração e os logs reais do provedor ficam pendentes de acesso ao ambiente publicado. Repetir a auditoria de dependências no CI e reavaliar privacidade e CSP antes de incorporar qualquer serviço de terceiros.
