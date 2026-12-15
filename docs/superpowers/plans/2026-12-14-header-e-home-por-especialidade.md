# Header por especialidade e home com banners — plano

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** trocar o header de 3 menus por uma barra de 8 especialidades em duas faixas e trocar a abertura do túnel da home por um carrossel de 6 banners, no modelo da FutureMed.

**Architecture:** `src/data/navigation.ts` vira a fonte única das 8 entradas (barra, menu de tela cheia, rodapé e busca). O header ganha duas faixas a partir de 1100 px e usa o header compacto + `MobileMenu` abaixo disso. A home (computador e celular) abre com `HomeBanners`, com dados em `src/data/banners.ts` e imagens já prontas em `public/media/home/banners/`.

**Tech Stack:** Vite + React 18 + TS, react-router, Vitest + Testing Library (jsdom), lucide-react, CSS com os tokens de `src/styles/tokens.css`.

**Spec:** `docs/superpowers/specs/2026-12-14-header-e-home-por-especialidade-design.md`

## Global Constraints

- Paleta branco e laranja, sem fundo escuro: `src/test/light-theme.test.tsx` precisa continuar passando.
- Alvos de toque ≥ 44 px, texto ≥ 13 px, `--ink-3` proibido em texto pequeno (use `--ink-2`), foco visível, tudo operável por teclado.
- Laranja `--orange` com texto `--ink`, nunca branco sobre laranja.
- Nenhum fato novo: textos só os fixados neste plano ou já presentes em `src/data`.
- `useMobileLayout()` (< 768 px) continua decidindo a barra fixa WhatsApp/Ligar e a home do celular; nada muda nela.
- Testes de celular sobrescrevem `window.matchMedia` e restauram no `afterEach` (o `src/test/setup.ts` responde sempre `false`).
- Commit: `git -c user.name="Lucas" -c user.email="hexaos@hexamedical.com.br" commit -F <arquivo>`, mensagem terminando com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Nunca `git stash`, nunca push.

## Review Focus

1. Teclado no menu: Tab entra na lista aberta, Esc fecha e devolve o foco ao link da entrada; entradas sem lista não ganham `aria-expanded`.
2. Carrossel com movimento reduzido: não troca sozinho; com o foco ou o mouse dentro, pausa; o botão Pausar/Retomar anuncia o estado (`aria-pressed`).
3. Largura 1024–1099 px: as 8 entradas não cabem, então o header compacto (com menu de tela cheia) precisa aparecer ali, sem barra fixa de WhatsApp/Ligar.
4. Rotas: todo `href` do menu existe em `src/App.tsx` (nenhum link novo para página inexistente).
5. Nenhum texto do banner dentro da imagem: título, frase e botão são HTML; a imagem tem `alt` e a legenda "Cena ilustrativa criada com IA".

---

### Task 1: Navegação em 8 especialidades

**Files:**
- Modify: `src/data/navigation.ts`
- Modify: `src/components/layout/Footer.tsx` (usa `footerNav`)
- Modify (se quebrar): `src/data/searchIndex.ts`
- Test: `src/test/navigation.test.ts` (novo)

**Interfaces:**
- Produces: `interface NavItem { label: string; href: string; description?: string; children?: NavItem[] }`; `navigation: NavItem[]` (8 entradas abaixo, nesta ordem); `footerNav: { label: string; links: NavItem[] }[]` com 3 grupos.

Entradas (label → href; filhos):
1. "Ressonância magnética" → `/solucoes/ressonancia-magnetica`; filhos: "Linha Esaote" `/solucoes/ressonancia-magnetica` (description "Os quatro sistemas lado a lado"), "Magnifico Open" `/solucoes/magnifico-open` ("Corpo inteiro"), "S-scan Open" `/solucoes/s-scan-open` ("Musculoesquelética e coluna"), "O-scan SMART" `/solucoes/o-scan-smart` ("Membros superiores e inferiores"), "G-scan Open" `/solucoes/g-scan` ("Inclinável, com e sem carga").
2. "Raio-X digital" → `/solucoes/radiografia-digital` (sem filhos).
3. "Bombas injetoras" → `/solucoes/bombas-injetoras`.
4. "Densitometria" → `/solucoes/densitometria`.
5. "Inteligência artificial" → `/solucoes/hexai`; filhos: "HexAI" `/solucoes/hexai` ("VUNO e SwiftMR"), "Careverse" `/solucoes/careverse` ("Cardiovascular e neurológica").
6. "Veterinária" → `/solucoes/veterinaria`; filhos: "Linha veterinária" `/solucoes/veterinaria`, "i_Space 1.5T-VET" `/solucoes/ispace-1-5t-vet`, "TurboTom 1S-VET" `/solucoes/turbotom-1s-vet`, "TurboTom 1S LITE VET" `/solucoes/turbotom-1s-lite-vet`.
7. "Serviços" → `/servicos`; filhos: os 4 atuais (Manutenção, Contratos de manutenção, Instalação e desinstalação, Reparo e laboratório).
8. "A Hexamedical" → `/empresa`; filhos: "Empresa" `/empresa`, "Materiais de apoio" `/materiais`, "Blog" `/blog`, "Ouvidoria" `/ouvidoria`, "Contato" `/contato`.

`footerNav`: "Soluções" (as entradas 1–6 como links simples, mais "Todas as soluções" `/solucoes`), "Serviços" (filhos da 7), "A Hexamedical" (filhos da 8). A label especial `"Empresa" → "A Hexamedical"` que hoje existe no Header e no MobileMenu deixa de ser necessária.

- [ ] **Step 1: testes** em `src/test/navigation.test.ts`:
  - `navigation.map(i => i.label)` igual à lista das 8 labels acima, na ordem.
  - nenhuma entrada tem mais de 5 filhos.
  - todo `href` (entradas e filhos) casa com uma rota de `src/App.tsx`: monte a lista de padrões a partir do arquivo (`/solucoes/:slug` vale para qualquer `/solucoes/<x>` cujo slug exista em `productPages`/páginas de linha; basta checar que cada `/solucoes/<slug>` está em `{ressonancia-magnetica, magnifico-open, careverse, radiografia-digital, bombas-injetoras, densitometria, hexai, veterinaria, s-scan-open, o-scan-smart, g-scan, ispace-1-5t-vet, turbotom-1s-vet, turbotom-1s-lite-vet}` e renderizando `<App/>`/rota não cai no NotFound se for mais simples).
  - `footerNav.map(g => g.label)` igual a `["Soluções", "Serviços", "A Hexamedical"]`.
- [ ] **Step 2:** `npx vitest run src/test/navigation.test.ts` → FAIL.
- [ ] **Step 3:** implementar os dados; Footer passa a mapear `footerNav`; ajustar `searchIndex.ts` se ele dependia dos 3 grupos antigos (a busca precisa continuar achando "coluna" → S-scan Open, ver `src/test/search-index.test.ts`).
- [ ] **Step 4:** `npx vitest run` dos testes de navegação, busca e rodapé → PASS.
- [ ] **Step 5:** commit "feat(nav): menu por especialidade".

### Task 2: Header em duas faixas e menu de tela cheia

**Files:**
- Create: `src/hooks/useCompactHeader.ts`
- Modify: `src/components/layout/Header.tsx`, `src/components/layout/MobileMenu.tsx`, `src/styles/chrome.css`, `src/styles/mobile-chrome.css`
- Test: `src/test/header-nav.test.tsx` (novo); atualizar `src/test/mobile-chrome.test.tsx`, `foundation.test.tsx`, `review-fixes.test.tsx`, `route-remount.test.tsx` onde esperarem os 3 menus antigos ou o modo transparente da home.

**Interfaces:**
- Consumes: `navigation`, `NavItem` (Task 1).
- Produces: `useCompactHeader(): boolean` — `true` quando `matchMedia("(max-width: 1099px)")`, lido de forma síncrona no primeiro render e atualizado no `change` (mesmo padrão e o mesmo fallback `addListener` de `src/hooks/useMobileLayout.ts`). Exporte `COMPACT_HEADER_QUERY = "(max-width: 1099px)"`.

Comportamento:
- **Compacto (`useCompactHeader()` true):** o header atual do celular (logo, Buscar, WhatsApp, Abrir menu) e o `MobileMenu` pelo evento `hexa:open-menu`. Hoje isso depende de `useMobileLayout()`; passa a depender de `useCompactHeader()`. A barra fixa (`MobileDock`) continua só < 768 px.
- **Largo (≥ 1100 px):** `<header>` com duas faixas:
  - `.site-header__top`: logo; contatos `tel:+5511973140914` ("+55 11 97314-0914", ícone `Phone`), WhatsApp (`whatsappHref(WHATSAPP_MESSAGE)`, nova aba, ícone `WhatsAppIcon`), `mailto:comercial@hexamedical.com.br` (ícone `Mail`); botão redondo "Buscar" (abre o `MobileMenu` com foco na busca — o mesmo `openMobileMenu({ search: true })`; o listener do evento passa a existir também no modo largo); link primário "Falar com especialista" (`/#contato` na home, `/contato` fora).
  - `<nav aria-label="Navegação principal" class="site-header__bar">`: as 8 entradas. Entrada com filhos: link + `ChevronDown`, `aria-haspopup="true"`, `aria-expanded`; painel `.site-nav-panel` com cada filho como link e, se houver, `description` numa segunda linha (`--ink-2`, 14 px). Abre no hover e no foco, fecha com Esc devolvendo o foco ao link da entrada (lógica atual mantida). Link ativo quando `pathname.startsWith(href)`.
- Sai: `site-header--overlay` (header sólido em todas as páginas), o botão `site-header__menu-button` e o painel `#mobile-navigation`.
- Mantém: some ao rolar para baixo (> 160 px) e volta ao subir; nunca some com foco dentro.
- `MobileMenu`: um grupo por entrada de `navigation`; entrada sem filhos vira uma linha só com o link dela; entrada com filhos mostra o título como link para o `href` e os filhos em linhas. Mantém busca, trava de Tab, Esc e devolução de foco.
- CSS: faixa de cima 72 px, fundo `--sand-50`, fio `--rule-light` embaixo; barra 52 px, fundo `--white`, links 16 px peso 600, sublinhado laranja de 2 px no ativo e no aberto; painel branco, raio 14 px, sombra do painel de navegação de DESIGN.md, largura 320 px, itens com alvo ≥ 44 px. Variável `--header-h` atualizada para a altura total (124 px) no modo largo.

- [ ] **Step 1: testes** em `src/test/header-nav.test.tsx` (renderize `<Header/>` em `MemoryRouter` com `matchMedia` sobrescrito):
  - largo: `getByRole("navigation", { name: "Navegação principal" })` contém 8 links de topo com as labels da Task 1; "Raio-X digital" não tem `aria-expanded`; "Ressonância magnética" tem `aria-expanded="false"`, vira `"true"` após `focus`, e o painel mostra "S-scan Open" e "Musculoesquelética e coluna"; `Escape` fecha e o foco volta ao link "Ressonância magnética".
  - largo: existem `href="tel:+5511973140914"` e `href="mailto:comercial@hexamedical.com.br"`; não existe botão "Abrir menu".
  - largo, rota `/`: o `<header>` não tem a classe `site-header--overlay`.
  - 1024 px (consulta `max-width: 1099px` true, `max-width: 767px` false): existe o botão "Abrir menu" e não existe a nav principal; clicar abre o diálogo "Menu" com 8 grupos; o `MobileDock` não aparece.
- [ ] **Step 2:** rodar → FAIL.
- [ ] **Step 3:** implementar hook, Header, MobileMenu e CSS.
- [ ] **Step 4:** `npx vitest run` inteiro → PASS (atualize os testes antigos que esperavam "Soluções/Serviços/Empresa" ou o overlay; não apague testes de teclado, foco ou busca).
- [ ] **Step 5:** commit "feat(header): duas faixas e barra por especialidade".

### Task 3: Carrossel de banners

**Files:**
- Create: `src/data/banners.ts`, `src/components/home/HomeBanners.tsx`, `src/styles/banners.css`
- Test: `src/test/home-banners.test.tsx` (novo)
- Imagens prontas (não gerar de novo): `public/media/home/banners/{rm,raiox,injetora,hexai,vet,lab}-{2400,1200}.webp` (21:9, 2400×1018 e 1200×509) e `{id}-m.webp` (recorte do lado do equipamento, 960×720).

**Interfaces:**
- Produces: `type HomeBanner = { id: "rm"|"raiox"|"injetora"|"hexai"|"vet"|"lab"; title: string; lead: string; cta: string; href: string; alt: string }`; `homeBanners: HomeBanner[]` (6, nesta ordem); componente `HomeBanners` sem props (default export), raiz `<section class="banners" aria-roledescription="carrossel" aria-label="Destaques">`.

Textos (exatos):

| id | title | lead | cta | href |
|---|---|---|---|---|
| rm | Ressonância magnética aberta Esaote | Quatro sistemas abertos, das extremidades ao corpo inteiro, com projeto da sala, instalação e manutenção. | Conheça a linha | /solucoes/ressonancia-magnetica |
| raiox | Radiografia digital | Sistemas DRGEM para a sala de raio-X, o leito e a UTI, placas DR Rayence e a linha Mindray. | Conheça os sistemas | /solucoes/radiografia-digital |
| injetora | Bombas injetoras de contraste | Para ressonância magnética, tomografia e hemodinâmica. | Conheça as injetoras | /solucoes/bombas-injetoras |
| hexai | Inteligência artificial na imagem | O SwiftMR acelera a aquisição na ressonância, e os módulos VUNO apoiam a análise de cérebro, tórax e idade óssea. | Conheça o HexAI | /solucoes/hexai |
| vet | Ressonância e tomografia veterinária | Para clínicas, hospitais e universidades veterinárias. | Conheça a linha veterinária | /solucoes/veterinaria |
| lab | Laboratório próprio de reparo | Quando uma bobina, placa ou fonte falha, o laboratório próprio analisa e tenta recuperar a peça. | Conheça o laboratório | /servicos/reparo |

`alt` de cada um: "<equipamento> numa sala clara de exames (cena ilustrativa)" — rm "Ressonância Esaote Magnifico Open", raiox "Sistema de radiografia Mindray DigiEye 350", injetora "Bomba injetora Accutron MR", hexai "Sala de laudo com imagem de ressonância acelerada pelo SwiftMR", vet "Ressonância veterinária WDM i_Space 1.5T-VET com um cachorro", lab "Bobina de ressonância na bancada do laboratório de eletrônica".

Comportamento:
- Um slide visível por vez (os outros com `hidden` e `aria-hidden`), cada um `role="group" aria-roledescription="slide" aria-label="N de 6"`. Primeiro `<h1>` só no slide 1 (os outros `<h2>`): a home não tem outro `h1`.
- `<picture>`: `<source media="(max-width: 767px)" srcset="…-m.webp">`, `<img srcset="…-1200.webp 1200w, …-2400.webp 2400w" sizes="100vw" width=2400 height=1018>`; o primeiro com `fetchpriority="high"`, os outros `loading="lazy"`.
- Legenda em cada slide: "Cena ilustrativa criada com IA" (13–14 px, `--ink-2`).
- Troca automática a cada 7000 ms; pausa enquanto o mouse ou o foco estão dentro; botão "Pausar"/"Retomar" com `aria-pressed`; com `prefers-reduced-motion: reduce` começa pausado e sem botão de troca automática ligada. Setas "Anterior"/"Próximo" (botões ≥ 44 px) e 6 pontos (`button`, `aria-label="Ir para o destaque N"`, `aria-current` no atual). Arraste horizontal ≥ 40 px no toque troca (pointer events, `touch-action: pan-y`). Teclas ← e → com o foco no carrossel.
- Troca visual: opacidade em 450 ms (`--dur-base`, `--ease-out`); sem movimento com redução.
- Layout ≥ 768 px: imagem cobre a seção (altura `min(42vw, 600px)`, `object-fit: cover`, `object-position: right center`), texto à esquerda na coluna de conteúdo (título `--step-4` peso 650, frase `--step-1` `--ink-2`, botão primário com seta), controles embaixo. < 768 px: imagem 4:3 em cima, texto embaixo sobre `--sand-50`, controles abaixo do texto.

- [ ] **Step 1: testes** em `src/test/home-banners.test.tsx` (`vi.useFakeTimers()`):
  - renderiza 6 slides; só o primeiro visível; o `h1` tem "Ressonância magnética aberta Esaote"; o link do slide 1 é "Conheça a linha" → `/solucoes/ressonancia-magnetica`.
  - após `vi.advanceTimersByTime(7000)` o visível é "Radiografia digital".
  - clicar "Pausar" → `aria-pressed="true"`, texto "Retomar"; avançar 14000 ms não troca.
  - "Próximo" no slide 6 volta ao 1; "Anterior" no 1 vai ao 6.
  - `matchMedia` com `prefers-reduced-motion: reduce` true: avançar 14000 ms não troca.
  - cada slide mostra "Cena ilustrativa criada com IA" e o `img` tem o `alt` da tabela.
  - `keyDown` ArrowRight no carrossel avança.
- [ ] **Step 2:** rodar → FAIL.
- [ ] **Step 3:** implementar dados, componente e CSS (importado pelo componente).
- [ ] **Step 4:** rodar → PASS.
- [ ] **Step 5:** commit "feat(home): carrossel de banners".

### Task 4: Home nova (computador e celular)

**Files:**
- Create: `src/data/homeSections.ts`, `src/components/home/Specialties.tsx`, `src/components/home/HomeServices.tsx`, `src/components/home/PartnerBrands.tsx`, estilos em `src/styles/home.css`
- Modify: `src/pages/Index.tsx`, `src/components/home/mobile/MobileHome.tsx`, `src/styles/home-mobile.css`, `DESIGN.md`, `public/media/home/SOURCES.md` (linhas dos banners já escritas pelo controlador; só conferir)
- Delete (se nada mais importar, conferir com grep): `src/components/home/HomeHero.tsx`, `heroClip.ts`, `LifecycleTimeline.tsx`, `Showroom.tsx`, `src/motion/stage/*`, `src/motion/SmoothScroll.tsx`, `src/lib/scroll.ts` e os testes que só cobrem eles (`stage.test.tsx`, `stage-align.test.ts`, partes de `home.test.tsx`/`home-light.test.tsx`/`motion-cleanup.test.tsx`). `src/motion/capability.ts` fica se outra página usa (Magnifico usa).
- Test: `src/test/home-sections.test.tsx` (novo); atualizar `home.test.tsx`, `home-mobile.test.tsx`, `mobile-rhythm.test.tsx`, `copy-facts.test.tsx`.

**Interfaces:**
- Consumes: `HomeBanners` (Task 3); `CompanyFacts`, `ProofVideos`, `ContactTriage` e seus dados (inalterados); `serviceCard(slug, true)` e `serviceOrder` de `src/data/pages/services.ts`; os recortes de `src/data/pages/solutions.ts` (exporte `cutouts` se preciso).
- Produces: `specialties: PageCard[]` (6), `partnerBrands: string[]`.

`specialties` (title · meta · href · imagem):
1. Ressonância magnética · "Esaote · quatro sistemas abertos" · `/solucoes/ressonancia-magnetica` · `cutouts.magnifico`
2. Raio-X digital · "DRGEM, Rayence e Mindray" · `/solucoes/radiografia-digital` · `cutouts.digieye`
3. Bombas injetoras · "Medtron · Accutron" · `/solucoes/bombas-injetoras` · `cutouts.accutron`
4. Densitometria · "DXA · densidade mineral óssea" · `/solucoes/densitometria` · sem imagem (cartela em `--wash` com o título grande)
5. Inteligência artificial · "VUNO, SwiftMR e Careverse" · `/solucoes/hexai` · `cutouts.hexai`
6. Veterinária · "Esaote e WDM" · `/solucoes/veterinaria` · `cutouts.ispace`

`partnerBrands`: `["Esaote", "DRGEM", "Mindray", "Rayence", "Medtron", "VUNO", "SwiftMR", "WDM", "Careverse"]`.

Ordem da home ≥ 768 px (`DesktopHome` vira um componente simples, sem palco, sem rolagem suave, sem cena presa): `HomeBanners` → `CompanyFacts` → `Specialties` (h2 "Especialidades", frase "Escolha a linha e veja os modelos, os dados do fabricante e o que a instalação pede.", grade de 3 colunas ≥ 1024 px, 2 abaixo; cartela branca com fio, foto `object-fit: contain` com `mix-blend-mode: multiply`, nome, meta, "Conheça" com seta) → `HomeServices` (h2 "Serviços", os 4 `serviceCard(slug, true)` em grade de 4/2 colunas) → `PartnerBrands` (h2 "Marcas com que trabalhamos", nomes em Archivo 600 `--ink-2`, faixa `--sand-100`) → `ProofVideos` → `ContactTriage` (mantém `id="contato"`).

Celular (`MobileHome`): `HomeBanners` no lugar de `.home-m__hero` (imagem + h1 + frase saem; o botão "Falar com especialista" e a busca "Buscar equipamento ou serviço" ficam logo abaixo do carrossel, num bloco com 20 px de margem lateral); o resto da home do celular continua igual.

DESIGN.md: trocar a descrição do hero do túnel (Overview, "Palco e movimento", Layout) pelo carrossel de banners e pelo header em duas faixas; registrar que as cenas dos banners são geradas com IA a partir da foto real e levam a legenda.

- [ ] **Step 1: testes** em `src/test/home-sections.test.tsx` (renderize `<Index/>` com `HelmetProvider` + `MemoryRouter`):
  - largo: a ordem dos `h2` começa por "Especialidades", "Serviços", "Marcas com que trabalhamos" (depois dos números) e existe o carrossel "Destaques"; não existe `canvas` nem `.hero`.
  - "Especialidades" tem 6 links com os títulos acima; "Densitometria" aponta para `/solucoes/densitometria`.
  - "Marcas com que trabalhamos" lista os 9 nomes.
  - celular (`max-width: 767px` true): o carrossel aparece antes de "Do que você precisa?"; o botão "Buscar equipamento ou serviço" continua lá; só há um `h1`.
- [ ] **Step 2:** rodar → FAIL.
- [ ] **Step 3:** implementar; remover o que ficou sem uso (grep antes de apagar).
- [ ] **Step 4:** `npx vitest run` inteiro, `npx eslint src --quiet`, `npx tsc --noEmit -p tsconfig.app.json` (o erro antigo de `replaceAll` em `wdm-ct-page.test.tsx` pode continuar; nenhum novo) e `npm run build` → OK.
- [ ] **Step 5:** commit "feat(home): home por especialidade com banners".
