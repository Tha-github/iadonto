# Reformulação visual — 30/11/2026

Referência aprovada: página de vendas "Contabilidade Duocon" no Behance. A página retornou 403 à leitura automática. A análise usou as capturas enviadas pela responsável pelo projeto, guardadas em `docs/referencia/` (fora da pasta pública). Nenhuma marca, texto, foto ou logotipo da referência foi reproduzido.

## O que foi aproveitado da referência

- Navbar em cápsula flutuante, com CTA em pílula.
- CTAs em pílula com degradê, círculo branco com ícone e sombra inferior que simula relevo.
- Banner dividido: selo de seção, título com trecho em destaque, descrição, CTA, informações complementares e elemento visual com selos flutuantes.
- Medalhão circular com a marca sobre a junção entre o banner e o primeiro painel.
- Alternância entre painéis claros e faixas neutras, com abas chanfradas nas transições.
- Selos de seção em pílula, títulos de peso médio com destaque colorido e arcos discretos como marca-d'água.
- Cards com degradê suave, sombra leve, aba colorida e ícone em círculo com anel.
- Rótulo "PASSO 01" com o número em destaque.
- Seção de demonstração com texto à esquerda e palco em degradê com smartphone inclinado, chip flutuante e carimbo circular.
- Footer em degradê com cantos superiores arredondados, saliência central com seta, selo da marca, CTA claro e colunas.

**Não reproduzido, por instrução:** fotografias como fundo de seção. Também não foram incluídos itens sem equivalente real na IAdonto: depoimentos, avaliações do Google e "anos de atuação".

## Design system

| Elemento | Padrão |
| --- | --- |
| Paleta | `#F2FFFB`, `#CFF7EA`, `#7FE3C6`, `#2AAE8A`, `#124D41`, mais `#17705A` para texto de destaque sobre branco (contraste ≥ 5:1) e neutros esverdeados (`#F3F6F5`, `#DFE5E3`) |
| Degradês | Primário `#124D41 → #1C7A62` (texto branco); fresco `#2AAE8A → #7FE3C6` (texto escuro, CTA no tema escuro); profundo `#0F3D34 → #124D41 → #1F8A6C` para painéis de destaque; medalhão `#124D41 → #2AAE8A` |
| Tipografia | Manrope variável local, mantida. Títulos em peso 600 com tracking negativo (antes 800), destaque por cor. Corpo 400, rótulos 700 em caixa alta com espaçamento de .12em |
| Botões | Primário em pílula com degradê e círculo com ícone; claro para fundos escuros; secundário como link sublinhado no banner |
| Superfícies | Painel branco, faixa neutra, card com degradê suave, painel profundo em degradê |
| Raios | Card 14 px, painel 28 px, pílula total |
| Sombras | Card leve, flutuante para selos e mockups |
| Breakpoints | 30, 36, 40, 48, 64 e 80 rem |

## Seções

| Seção | Composição |
| --- | --- |
| Navbar | Mesma estrutura e comportamento, em cápsula branca e opaca, com o logotipo oficial |
| Banner | Desktop dividido. Mobile centralizado, com o visual abaixo dos botões. Enquanto a foto licenciada não chega, o visual é a ilustração odontológica sobre halo em degradê. Ver "Foto do banner" |
| Problemas | Seis cards com medalhão sobreposto e aba inferior, em 3 × 2 no desktop, 2 colunas no tablet e 1 no mobile. Texto de apoio centralizado abaixo |
| Passo a passo | Título à esquerda e quatro cards "PASSO 01–04". Caminhos complementares em faixa tracejada. CTA ao final |
| Funcionalidades | Coluna editorial com destaque "24h" em painel profundo e lista de sete recursos com ícones discretos |
| Presença digital | Três cards com representação gráfica de site e perfil, grade de conteúdos e anúncio, além de lista com marcador em anel. Faixa de destino: "WhatsApp exclusivo da IA" |
| Demonstração | Texto e aviso de simulação à esquerda. Palco em degradê com iPhone em CSS, inclinado 7° no desktop: ilha dinâmica, cabeçalho da Clínica Sorriso, seis mensagens em texto real, compositor decorativo, chip "Demonstração sem dados reais" e carimbo com o logotipo |
| Relatório | Mensagem mensal "Enviado pelo WhatsApp", com três destaques em painel profundo e quatro linhas com fonte. Identificação "Exemplo ilustrativo" mantida |
| Simulador | Campos em pílula num card claro e resultados em painel profundo com cores locais acessíveis. Fórmulas, campos e validações sem alteração |
| Investimento | Bloco único: preço em painel profundo com condições, entregas com marcador em anel. O CTA aparece só com o WhatsApp comercial configurado |
| FAQ | Itens independentes com botão circular de expansão, texto alinhado à esquerda |
| CTA final | Painel profundo com arcos, título centralizado e CTA claro |
| Footer | Degradê com saliência "voltar ao início", selo com logotipo e nome, descrição, CTA, colunas. Totalmente centralizado no mobile |

## Foto do banner

O espaço está preparado. Para usar uma foto licenciada:

1. Salve o arquivo em `public/assets/`, com nome iniciado por `hero-`, por exemplo `hero-odontologia.jpg`.
2. Em `src/content/landing.ts`, preencha `heroImage` com `src`, `width`, `height` e `alt`.

A foto passa pelo otimizador (AVIF/WebP) e é carregada com prioridade. Fotos com fundo recortado, em PNG transparente, se integram melhor ao halo, como na referência.

## Logotipo

O arquivo oficial tem fundo branco opaco. No tema claro, o fundo se funde à navbar branca. No footer, no medalhão e no carimbo, o logotipo fica sobre círculos ou pílulas brancas, como a marca na referência. **No tema escuro, a navbar mostra o quadro branco do arquivo:** é necessária uma versão oficial com fundo transparente e variante clara.

## Arquivos

- **Novos:** `src/components/{arcs,section-head}.tsx`, `docs/referencia/*.png`.
- **Reescritos:**
  - Seções: `src/sections/{hero,clinic-challenges,clinic-process,clinic-features,digital-presence,whatsapp-demo,monthly-report,investment,faq,conversion}.tsx`
  - Componentes: `src/components/{footer,ui}.tsx`
  - Estilos: `src/styles/*.css`
- **Alterados:**
  - Componentes: `src/components/{navbar,icon,logo}.tsx`, `src/sections/clinic-simulator.tsx` (somente o cabeçalho)
  - Conteúdo: `src/content/{landing,clinic-journey,commercial-details,commercial-offer}.ts`, `.env.example`
  - Configuração: `next.config.ts` (padrão local `/assets/hero-*`), `src/app/not-found.tsx`
  - Testes e documentação: `e2e/landing.spec.ts`, `PERFORMANCE.md`
