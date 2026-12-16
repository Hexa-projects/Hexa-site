# Header de 4 itens e Hexamedical Vet: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** trocar o header pelo desenho aprovado pelo Lucas (4 itens), criar as páginas SwiftMR, JLK e Radiobotics, pôr os folhetos PDF nas RMs e montar o site Hexamedical Vet, servido em `vet.hexamedical.com.br` pelo mesmo app.

**Architecture:** um contexto de site (`SiteProvider`/`useSite`) diz ao cabeçalho, ao rodapé, aos botões de WhatsApp e ao link canônico se a página é do site principal ou do Vet. O app decide pelo host: em `vet.hexamedical.com.br` as rotas do Vet ficam na raiz; em qualquer outro host (local, prévia, www) ficam sob `/vet`. Na produção, o www redireciona `/vet/*` para o domínio Vet (vercel.json, por host).

**Tech Stack:** Vite + React 18 + TS, React Router 6, Vitest + Testing Library, CSS próprio em `src/styles`.

**Spec:** desenho aprovado na conversa de 2026-12-16 (resumo abaixo, em "Desenho").

## Desenho (aprovado pelo Lucas em 2026-12-16)

- Header principal, nesta ordem:
  1. **A Hexamedical** (`/empresa`): Sobre nós (`/empresa`), Blog (`/blog`), Contato (`/contato`). A Ouvidoria sai do header e fica no rodapé.
  2. **Ressonância Magnética** (`/solucoes/ressonancia-magnetica`): O-scan SMART, S-scan Open, G-scan Open, Magnifico Open, cada um com a foto do modelo no painel aberto.
  3. **HexAI** (`/solucoes/hexai`): Careverse, SwiftMR, JLK, Radiobotics.
  4. **Linha Veterinária**: botão (não dropdown) que leva ao site Vet.
- Raio-X digital, Bombas injetoras, Densitometria e Serviços saem do header e continuam no rodapé, na home e em `/solucoes`.
- Folhetos: só os da marca Hexamedical vão para o site (4 RMs humanas, 3 RMs veterinárias, SwiftMR). Os de JLK e Radiobotics citam a Futuremed: viram fonte de texto, não download.
- Site Vet: home própria; Ressonância Magnética com os 3 cards Esaote (foto + PDF + página), mais o i_Space 1.5T-VET (WDM, alto campo) como quarto card; páginas de cada modelo; Tomografia com os dois TurboTom WDM. Nunca citar a Futuremed. Itens veterinários da pasta Futuremed ficam fora.
- Decisões minhas (registradas, o Lucas pode mudar): i_Space entra na página de RM Vet como quarto card; o VUNO sai do menu e continua na página da HexAI; o domínio Vet só é ligado na Vercel/DNS com autorização, no fim.

## Global Constraints

- Fatos só de fonte: folhetos em `C:\Users\lucas\Downloads\OneDrive_2026-12-16`, transcritos em `scratchpad/folhetos/fatos.md`; dados já existentes em `src/data`. Nada inventado.
- Nunca escrever "Futuremed", "FutureAI" nem "FutureVet" em código, texto ou nome de arquivo público (teste `copy-facts`).
- Paleta branco e laranja; tipografia e componentes do kit (`src/components/page`).
- Português nos textos e nos nomes de teste. Commits com `git -c user.name=Lucas -c user.email=hexaos@hexamedical.com.br commit` e rodapé `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Não versionar `docs/superpowers/plans/relatorios/`.
- Testes: `npx vitest run <arquivo>`; suíte inteira `npx vitest run` (o erro de `requestAnimationFrame` depois do teardown já existia e não conta). `npx eslint --quiet src` e `npm run build` limpos.

## Review Focus

- Link do botão Linha Veterinária: em `www.hexamedical.com.br`/`hexamedical.com.br` vai para `https://vet.hexamedical.com.br/`; em local/prévia vai para `/vet`. Teste com os dois hosts.
- Links internos do Vet: no host Vet não podem ter `/vet` na frente; fora dele precisam ter. Teste que renderiza a home Vet nos dois modos e confere os `href`.
- URLs antigas (`/solucoes/veterinaria`, `/solucoes/ispace-1-5t-vet`, `/solucoes/turbotom-1s-vet`, `/solucoes/turbotom-1s-lite-vet`, `/area-veterinaria*`, `/solucoes/vet-mr-grande`) não podem dar 404.
- Canônico das páginas Vet: `https://vet.hexamedical.com.br/<caminho sem /vet>`.
- PDFs pesados: nenhum arquivo em `public/media/folhetos` acima de 6 MB.

---

### Task 1: Folhetos PDF nas páginas de RM

**Files:**
- Create: `public/media/folhetos/*.pdf` (8 arquivos), `scripts/comprimir-folhetos.py` (fora do build, documenta a origem)
- Modify: `src/data/pages/solutions.ts` (tipo `ProductContent` + 3 RMs), `src/data/pages/magnifico.ts`, `src/pages/solucoes/ProductPage.tsx`, `src/pages/solucoes/MagnificoPage.tsx`
- Test: `src/test/folhetos.test.tsx`

**Interfaces:**
- Produces: `export type Brochure = { href: string; sizeLabel: string }` em `solutions.ts`; campo opcional `brochure?: Brochure` em `ProductContent`; `magnifico.brochure: Brochure`. Arquivos: `o-scan-smart.pdf`, `s-scan-open.pdf`, `g-scan-open.pdf`, `magnifico-open.pdf`, `magnifico-vet.pdf`, `o-scan-vet.pdf`, `vet-mr-grande-elite.pdf`, `swiftmr.pdf`.

- [ ] Teste: para cada slug `o-scan-smart`, `s-scan-open`, `g-scan` e para a página Magnifico, o hero tem um link "Baixar folheto" com `href` `/media/folhetos/<arquivo>.pdf`, atributo `download` e o tamanho no texto ("PDF, 1,2 MB"); cada arquivo listado existe em `public/` e tem no máximo 6 MB.
- [ ] Rodar e ver falhar.
- [ ] Comprimir com PyMuPDF (`doc.rewrite_images(dpi_threshold=200, dpi_target=150, quality=75)` e `doc.save(garbage=4, deflate=True)`; se ainda passar de 6 MB, `dpi_target=110`). O script lê da pasta do OneDrive e grava em `public/media/folhetos/`. `sizeLabel` com vírgula decimal e uma casa ("3,4 MB").
- [ ] Ação nova no hero: `{ label: \`Baixar folheto (PDF, ${sizeLabel})\`, href, kind: "quiet", download: true }`. Se o `PageHero` não aceitar `download`, acrescentar o campo opcional ao tipo da ação e renderizar `<a download>`.
- [ ] Rodar o teste e a suíte; commit "feat(rm): folhetos PDF nas páginas de ressonância".

### Task 2: Contexto de site e header de 4 itens

**Files:**
- Create: `src/lib/site.ts`, `src/components/layout/SiteContext.tsx`
- Modify: `src/data/navigation.ts`, `src/data/routes.ts` (`canonicalUrl`), `src/components/layout/{Header,MobileMenu,Footer,MobileDock,WhatsAppFab}.tsx`, `src/components/page/PageShell.tsx`, `src/styles/*` do header (botão da Linha Veterinária e miniatura no painel)
- Test: `src/test/header-nav.test.tsx`, `src/test/navigation.test.ts`, novo `src/test/site-context.test.tsx`

**Interfaces:**
- `src/lib/site.ts`: `VET_HOST = "vet.hexamedical.com.br"`, `VET_ORIGIN = "https://vet.hexamedical.com.br"`, `MAIN_HOSTS = ["www.hexamedical.com.br", "hexamedical.com.br"]`, `isVetHost(hostname: string): boolean`, `vetEntryHref(hostname: string): string` (`${VET_ORIGIN}/` nos `MAIN_HOSTS`, senão `"/vet"`), `currentHostname(): string` (`window.location.hostname`, `""` sem window).
- `NavItem` ganha `image?: string`, `external?: boolean`, `variant?: "button"`.
- `SiteContext.tsx`: `type SiteConfig = { id: "main" | "vet"; basePath: "" | "/vet"; canonicalOrigin: string; brand: { label: string; tag?: string }; navigation: NavItem[]; footerNav: { label: string; links: NavItem[] }[]; contactHref: string; whatsappMessage: string }`; `mainSite(hostname: string): SiteConfig`; `SiteProvider({ value, children })`; `useSite(): SiteConfig` (padrão: `mainSite(currentHostname())`); `sitePath(site, path): string` (`basePath + path`, e `"/"` vira `basePath || "/"`).
- `canonicalUrl(pathname: string, origin = SITE_URL)`; o `PageShell` passa `site.canonicalOrigin` e tira o `basePath` do pathname.
- Header, MobileMenu, Footer, MobileDock e WhatsAppFab leem `useSite()`: navegação, rodapé, mensagem do WhatsApp, link de contato, marca (no Vet, o logo ganha a etiqueta "Vet"). Item `external` vira `<a href>`; `variant: "button"` ganha a classe `site-nav-link--button` (contorno laranja, sem chevron). No painel, filho com `image` mostra a miniatura (64×48, `object-fit: contain`, fundo claro) antes do texto.
- Rodapé principal: "Soluções" com Ressonância magnética, Raio-X digital, Bombas injetoras, Densitometria, HexAI, Careverse, Linha veterinária (externo), Todas as soluções; "Serviços" igual; "A Hexamedical" com Sobre nós, Blog, Ouvidoria, Contato.

- [ ] Testes: o header principal tem exatamente os rótulos "A Hexamedical", "Ressonância Magnética", "HexAI", "Linha Veterinária", nessa ordem; o dropdown da RM lista os 4 modelos na ordem do desenho, cada um com `<img>`; o da HexAI lista Careverse, SwiftMR, JLK, Radiobotics; "Linha Veterinária" aponta para `/vet` com host `localhost` e para `https://vet.hexamedical.com.br/` com host `www.hexamedical.com.br`; Ouvidoria não está no header e está no rodapé; o rodapé tem Raio-X digital, Bombas injetoras, Densitometria e Serviços; `canonicalUrl("/x", "https://vet.hexamedical.com.br")` dá `https://vet.hexamedical.com.br/x`.
- [ ] Rodar e ver falhar; implementar; rodar os testes do header, do menu móvel e a suíte; conferir no navegador em 1440 e 390 que o menu cabe numa linha em 1100 px.
- [ ] Commit "feat(header): menu de 4 itens do desenho aprovado".

### Task 3: Páginas SwiftMR, JLK e Radiobotics

**Files:**
- Modify: `src/data/pages/solutions.ts` (`lines.swiftmr`, `lines.jlk`, `lines.radiobotics`; a HexAI ganha a seção "Soluções HexAI" com 4 cards no topo), `src/App.tsx` (`lineSlugs`), `src/data/routes.ts` (`publicRoutes`), `public/sitemap.xml`, `src/data/searchIndex.ts` se listar páginas à mão, mídia em `public/media/hexai/`
- Test: `src/test/lines-pages.test.tsx`

**Interfaces:**
- Consumes: `Brochure` (Task 1), para o botão do folheto do SwiftMR; `LineContent` existente.
- Rotas: `/solucoes/swiftmr`, `/solucoes/jlk`, `/solucoes/radiobotics`.

- [ ] Testes: as três rotas abrem; cada uma tem h1 com o nome, `Fonte:` ou texto só dos fatos de `fatos.md`; JLK e Radiobotics não contêm "Future"; a página HexAI tem cards com links para as 4 soluções; o SwiftMR mostra o botão do folheto.
- [ ] Rodar e ver falhar; escrever o conteúdo a partir de `fatos.md` (SwiftMR: o que já está na HexAI mais o folheto). Estudos e números só como aparecem no folheto, com a fonte. Ressalva de apoio ao diagnóstico em JLK e Radiobotics: "A interpretação dos exames e o laudo seguem com o médico."
- [ ] Rodar testes e suíte; commit "feat(hexai): páginas do SwiftMR, JLK e Radiobotics".

### Task 4: Site Hexamedical Vet

**Files:**
- Create: `src/data/pages/vet.ts`, `src/pages/vet/VetHome.tsx`, `src/pages/vet/VetLinePage.tsx`, `src/pages/vet/VetProductPage.tsx`, `src/pages/vet/VetRoutes.tsx`, `public/media/vet/*.webp`, `public/sitemap-vet.xml`
- Modify: `src/App.tsx`, `src/pages/solucoes/ProductPage.tsx` (extrair `ProductView({ product })`), `src/data/routes.ts` (redirects e `publicRoutes`), `vercel.json`, `public/robots.txt`, `src/data/{home,banners,homeSections}.ts`, `src/data/pages/solutions.ts` (tirar `lines.veterinaria`, `vetFamily` passa a apontar para o Vet)
- Test: novo `src/test/vet-site.test.tsx`, `src/test/routes-redirects.test.ts`, `src/test/seo.test.ts`

**Interfaces:**
- Consumes: `SiteProvider`, `sitePath`, `isVetHost`, `VET_ORIGIN` (Task 2); `Brochure` (Task 1); `ProductContent`, `vetProducts` (WDM).
- `vet.ts`: `vetSite(basePath: "" | "/vet"): SiteConfig` (navegação Vet: Ressonância Magnética com os 4 sistemas, Tomografia com os 2 TurboTom, Contato; item "Linha humana" externo para o www; `canonicalOrigin: VET_ORIGIN`; WhatsApp "Olá! Vim pelo site da Hexamedical Vet."); `vetPages(basePath)` devolve home, linhas e produtos com hrefs já prefixados.
- Rotas relativas ao Vet: `/`, `/ressonancia-magnetica`, `/ressonancia-magnetica/:slug` (`magnifico-vet`, `o-scan-vet`, `vet-mr-grande-elite`, `ispace-1-5t-vet`), `/tomografia`, `/tomografia/:slug` (`turbotom-1s-vet`, `turbotom-1s-lite-vet`), `/contato` (canais do WhatsApp, telefone e e-mail; sem formulário novo).
- `AppRoutes({ hostname = currentHostname() })`: no host Vet, só `VetRoutes base=""` e 404; fora dele, as rotas atuais mais `/vet/*` com `VetRoutes base="/vet"`.
- Redirects (`legacyRedirects` + vercel.json): `/solucoes/veterinaria`, `/area-veterinaria`, `/area-veterinaria-hexamedical`, `/solucoes/veterinario`, `/solucoes/vet-mr-grande` → `/vet`; `/solucoes/ispace-1-5t-vet` → `/vet/ressonancia-magnetica/ispace-1-5t-vet`; os dois TurboTom → `/vet/tomografia/<slug>`. No vercel.json, mais um redirect com `has: [{ "type": "host", "value": "www.hexamedical.com.br" }]`: `/vet` e `/vet/:path*` → `https://vet.hexamedical.com.br/:path*`.
- `sitemap-vet.xml` com as URLs do Vet no domínio Vet; `robots.txt` lista os dois sitemaps.

- [ ] Testes: home Vet abre em `/vet` (host localhost) e em `/` (host Vet), com h1, hero com animal e os links certos para cada modo; a página de RM tem 4 cards, 3 com link de PDF; cada página de modelo abre, mostra os fatos do folheto e o botão do folheto; tomografia lista os 2 TurboTom; o header do Vet tem a etiqueta "Vet" e o item "Linha humana"; as URLs antigas redirecionam; o canônico é do domínio Vet; nenhuma página Vet contém "Future".
- [ ] Rodar e ver falhar; implementar; a home do site principal e o hub de soluções passam a apontar para o Vet (`vetEntryHref`).
- [ ] Rodar testes e suíte; conferir no navegador `/vet` em 1440 e 390; commit "feat(vet): site Hexamedical Vet".

### Task 5: Verificação final

- [ ] Suíte, lint e build. Prévia na Vercel (push da branch), prints de 1440 e 390 do header, de `/vet` e de uma página de modelo. Revisão final (skill `revisao-final`) sobre o diff inteiro. Nada vai para produção nem para o DNS sem autorização.
