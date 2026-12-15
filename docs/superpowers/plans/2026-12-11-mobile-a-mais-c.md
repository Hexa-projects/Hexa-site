# Mobile A + C: plano de implementação

> **Para quem executa:** subskill obrigatória: superpowers:subagent-driven-development ou superpowers:executing-plans. Os passos usam caixas de seleção (`- [ ]`).

**Meta:** trocar o layout de celular do site (abaixo de 768 px) pelo desenho A + C, sem mexer no layout de tablet e computador.

**Arquitetura:**
- Um hook síncrono `useMobileLayout()` decide a marcação nos pontos onde a estrutura muda:
  - home móvel própria;
  - menu em tela cheia com busca;
  - barra fixa;
  - rodapé em sanfona;
  - comparativo em cartões.
- O resto (kit das páginas internas) muda só por CSS, em `@media (max-width: 767px)`.
- A busca roda no navegador, sobre os dados que o site já tem.

**Tecnologia:** Vite, React 18, TypeScript, react-router, Vitest e Testing Library, GSAP.

**Desenho:** `docs/superpowers/specs/2026-12-11-mobile-a-mais-c-design.md`.

**Referência visual** (valores de CSS para copiar): a maquete aprovada, salva em `docs/superpowers/specs/2026-12-11-mobile-a-mais-c-maquete.html`.
- Classes da maquete e seus equivalentes:
  - `.top` → cabeçalho;
  - `.need` → atalhos;
  - `.list` → linhas do catálogo;
  - `.seg` → segmento;
  - `.chips` → filtros;
  - `.steps` e `.card` → etapas;
  - `.rail` e `.vid` → vídeos;
  - `.dock` → barra fixa;
  - `.anchors` → abas da página;
  - `.kf` → três dados;
  - `.bars` → barras;
  - `.spec` → ficha;
  - `.sheet`, `.grp` e `.rows` → menu.

## Restrições globais

- **Mobile:** é `(max-width: 767px)`, uma constante só, `MOBILE_QUERY`, em `src/hooks/useMobileLayout.ts`. Tablet e computador não mudam: os testes atuais continuam passando sem alteração de expectativa, exceto onde este plano diz.
- **Visual:**
  - sem fundos escuros;
  - cores só dos tokens: `--orange #f87517`, `--orange-ink #a34800`, `--wash #fff5ed`, `--sand-100 #f6f1eb`, `--ink`, `--ink-2`, `--ink-3`, `--rule-light`;
  - fontes Archivo (títulos, `font-stretch:112%`) e Source Sans 3.
- **Tamanhos:**
  - alvos de toque ≥ 44 px;
  - corpo ≥ 16 px;
  - nenhum texto < 13 px;
  - título da home 34 px; títulos de seção 24–26 px; h1 das internas 32 px.
- **Conteúdo:** nenhum texto, número ou afirmação novos além dos rótulos de interface listados aqui. Rótulos permitidos:
  - "Buscar equipamento ou serviço"
  - "Ver todos os equipamentos"
  - "Ver todos os serviços"
  - "Ver as N linhas da ficha"
  - "Mostrar menos"
  - "Ligar"
  - "WhatsApp"
  - "Do que você precisa?"
  - "Catálogo"
  - "Da compra ao reparo"
  - "Fechar menu"
  - "Nada encontrado para “…”"
  - nomes das seções que já existem
- **Telefone:** `PHONE_TEL` e `PHONE_DISPLAY` de `src/data/pages/company.ts`.
- **WhatsApp:** `whatsappHref()` de `src/data/home.ts`.
- **Rolagem lateral:** nenhuma página pode ter (`document.documentElement.scrollWidth <= 390` em 390 px).
- **Rotas:** o encaminhamento de `/lp/careverse/` e as rotas não mudam.
- **Commits:** `git -c user.name="Lucas" -c user.email="hexaos@hexamedical.com.br" commit -F <arquivo>`, terminando com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Antes de cada commit:** `npx vitest run` todo verde, `npx eslint src` sem erros, `npm run build` ok.

## Pontos de atenção

1. **Barra fixa:** ela não pode cobrir o fim da página nem o botão de enviar da Ouvidoria. O `body` ganha `padding-bottom` igual à altura da barra mais a área segura.
2. **Busca sem resultado ou com acento** ("ressonancia" acha "Ressonância"; "xyz" mostra a mensagem de nada encontrado com o WhatsApp).
3. **Menu aberto:**
   - trava a rolagem do fundo;
   - Esc fecha;
   - o foco vai para o campo de busca;
   - ao navegar, o menu fecha.
4. **Abas da página interna:**
   - só aparecem com 3 ou mais seções com título;
   - não cobrem o título da seção ao pular (`scroll-margin-top`);
   - a aba ativa acompanha a rolagem.
5. **Girar o celular ou redimensionar** cruzando 768 px troca a marcação sem erro (o hook escuta `change`).

---

### Tarefa 1: hook de layout móvel e índice da busca

**Arquivos:**
- Criar: `src/hooks/useMobileLayout.ts`, `src/data/searchIndex.ts`
- Teste: `src/test/mobile-layout.test.tsx`, `src/test/search-index.test.ts`

**Interfaces que esta tarefa entrega:**
- `export const MOBILE_QUERY = "(max-width: 767px)"`
- `export function useMobileLayout(): boolean`
  - lê `window.matchMedia(MOBILE_QUERY).matches` já no `useState` inicial, sem render de computador antes;
  - escuta `change`.
- `export type SearchHit = { group: "Equipamentos" | "Serviços" | "Páginas"; title: string; meta: string; href: string; image?: MediaImage }`
- `export function searchSite(query: string): SearchHit[]`
  - normaliza minúsculas e remove acentos (NFD);
  - todas as palavras da busca precisam aparecer no texto do item;
  - devolve na ordem Equipamentos, Serviços, Páginas;
  - consulta vazia ou só espaços devolve `[]`.
- **Fontes do índice:**
  - `showroom`:
    - title = name;
    - meta = line;
    - texto = name, line, spec e os rótulos dos filtros de `showroomFilters`;
    - image = image.
  - `services` (na ordem de `serviceOrder`):
    - title;
    - meta = eyebrow;
    - texto = title, lead e scope;
    - href `/servicos/${slug}`;
    - image = hero.
  - `navigation`, filhos de Soluções e Empresa que não sejam já um equipamento do showroom (mesmo href):
    - grupo "Páginas";
    - meta = rótulo do grupo pai.

- [ ] **Passo 1: testes que falham.**
  - `searchSite("ressonancia")` inclui "Magnifico Open".
  - `searchSite("bobina")` inclui "Reparo e laboratório".
  - `searchSite("VETERINÁRIA")` inclui "Vet-MR Grande".
  - `searchSite("ouvidoria")` tem um item do grupo "Páginas" com href `/ouvidoria`.
  - `searchSite("  ")` é `[]`.
  - `searchSite("xyzqw")` é `[]`.
  - O teste do hook usa `matchMedia` falso com `matches: true`: o primeiro render já devolve `true`. Um evento `change` para `false` troca o valor.
- [ ] **Passo 2:** rodar `npx vitest run src/test/search-index.test.ts src/test/mobile-layout.test.tsx` e ver falhar.
- [ ] **Passo 3:** implementar.
- [ ] **Passo 4:** rodar de novo e ver passar.
- [ ] **Passo 5:** commit "feat(mobile): hook de layout movel e indice da busca".

### Tarefa 2: cabeçalho, menu com busca, barra fixa e rodapé no celular

**Arquivos:**
- Modificar: `src/components/layout/Header.tsx`, `Footer.tsx`, `Layout.tsx`
- Criar: `src/components/layout/MobileMenu.tsx`, `src/components/layout/SiteSearch.tsx`, `src/components/layout/MobileDock.tsx`, `src/styles/mobile-chrome.css` (importado em `Layout.tsx`)
- Teste: `src/test/mobile-chrome.test.tsx`

**Comportamento:**
- **Cabeçalho móvel** (`useMobileLayout()` verdadeiro):
  - logo (`site-header__logo`, altura 28 px, fundo transparente; corrigir a caixa cinza que aparece atrás dele no iPhone);
  - três botões redondos de 44 px:
    1. "Buscar": abre o menu com foco na busca;
    2. "WhatsApp": link laranja para `whatsappHref("Olá! Vim pelo site da Hexamedical.")`, nova aba;
    3. "Abrir menu".
- **Comportamento do cabeçalho no celular:**
  - fica sempre fixo no topo com fundo branco translúcido (sem sumir ao rolar);
  - na home ele também é branco desde o topo;
  - o `--header-h` móvel é 60 px.
- **MobileMenu:**
  - `role="dialog"`, `aria-modal="true"`, rótulo "Menu";
  - ocupa a tela inteira;
  - topo com logo e botão "Fechar menu";
  - `SiteSearch` com campo `type="search"` rotulado "Buscar equipamento ou serviço";
  - sem busca: os três grupos de `navigation` em listas de linhas com seta (grupo "Empresa" com o título "A Hexamedical", como hoje);
  - com busca: resultados de `searchSite` agrupados, em linhas com miniatura de 60 px quando houver imagem;
  - sem resultado: `Nada encontrado para “{q}”.` e o link do WhatsApp;
  - no fim, os botões WhatsApp e Ligar;
  - trava a rolagem do `body` enquanto aberto;
  - Esc fecha;
  - fecha ao mudar de rota.
- **No computador:** o cabeçalho continua exatamente como hoje.
- **MobileDock:**
  - renderizado pelo `Layout` só no celular;
  - `nav` rotulado "Atalhos de contato";
  - grade de duas colunas: "WhatsApp" (laranja, `whatsappHref(...)` com a mesma mensagem do cabeçalho) e "Ligar" (`PHONE_TEL`);
  - `position: fixed` no rodapé da tela, com `padding-bottom: env(safe-area-inset-bottom)`;
  - `body` (classe `has-dock`) ganha o espaço equivalente.
- **Rodapé no celular:**
  - cada grupo vira `<details>` com `<summary>` (o mesmo rótulo de hoje);
  - logo, frase, telefone, e-mail e as linhas legais continuam;
  - no computador, igual a hoje.

- [ ] **Passo 1: testes que falham** (com `matchMedia` verdadeiro):
  - os botões "Buscar", "WhatsApp" e "Abrir menu" existem;
  - clicar em "Abrir menu" mostra o dialog "Menu";
  - digitar "coluna" no campo mostra um link "S-scan Open";
  - digitar "xyzqw" mostra o texto "Nada encontrado";
  - Esc fecha o dialog;
  - o dock tem um link "Ligar" com `href="tel:+5511973140914"` e um link "WhatsApp" para `wa.me`;
  - o rodapé tem um `details` com `summary` "Serviços".
  - Com `matchMedia` falso: nenhum dock e nenhum botão "Buscar"; os testes atuais do cabeçalho continuam passando.
- [ ] **Passo 2:** rodar e ver falhar.
- [ ] **Passo 3:** implementar. O CSS sai da maquete (`.top`, `.ico`, `.sheet`, `.grp`, `.rows`, `.list`, `.dock`, `details`/`summary`), adaptado aos tokens.
- [ ] **Passo 4:** rodar e ver passar; rodar toda a bateria.
- [ ] **Passo 5:** commit "feat(mobile): cabecalho, menu com busca, barra fixa e rodape em sanfona".

### Tarefa 3: home móvel

**Arquivos:**
- Criar: `src/components/home/mobile/MobileHome.tsx` (um arquivo por bloco, se passar de ~150 linhas), `src/styles/home-mobile.css`
- Modificar: `src/pages/Index.tsx`
  - celular: renderiza `<MobileHome />` dentro do `Layout`, sem `StageCanvas`, sem `SmoothScroll` e sem a cena de gatilho do palco;
  - computador: igual a hoje.
- Teste: `src/test/home-mobile.test.tsx`

**Blocos, na ordem (dados existentes de `src/data/home.ts` e `homeMedia.ts`):**
1. **Abertura:**
   - `<img>` do pôster do túnel (`homeMedia` hero `poster`), 4:3, `object-fit: cover`, raio inferior de 28 px;
   - h1 com o título atual da home;
   - parágrafo curto (o mesmo lead atual da home);
   - botão laranja "Falar com especialista" (âncora `#contato`, que leva aos atalhos);
   - campo-botão "Buscar equipamento ou serviço", que abre o menu com foco na busca (evento ou contexto compartilhado com o cabeçalho; escolha um, documente e teste).
2. **Faixa de números:** `companyFacts`, valor sem quebra de linha, rótulo curto em até 2 linhas.
3. **"Do que você precisa?"** (`id="contato"`):
   - `triage` em linhas com foto (`lifecycle` da etapa `stage` de cada caminho);
   - cada linha é um link `whatsappHref(item.whatsappText)` em nova aba, com título e `body`.
4. **"Catálogo":**
   - segmento "Equipamentos" | "Serviços" (botões com `aria-pressed`);
   - em Equipamentos:
     - chips de `showroomFilters` (sem os filtros que ficariam vazios), rolagem lateral;
     - lista com no máximo 5 itens do filtro;
     - link "Ver todos os equipamentos" para `/solucoes`;
   - em Serviços:
     - as 4 linhas de `services` (na ordem de `serviceOrder`), com o hero de cada um;
     - link "Ver todos os serviços" para `/servicos`.
5. **"Da compra ao reparo":**
   - `lifecycle` em abas (`role="tablist"`, botões `role="tab"` com `aria-selected`, setas esquerda e direita mudam de aba);
   - painel com a foto, o título, o `body` e o link da etapa.
6. **"Quem já trabalhou com a gente":** os dois vídeos de `ProofVideos` (reaproveitar o componente `ProofVideo`, exportando-o) num trilho de arrastar (`scroll-snap`).

- [ ] **Passo 1: testes que falham** (com `matchMedia` verdadeiro, renderizando `Index`):
  - h1 presente;
  - 3 links de atalho para `wa.me`;
  - o segmento troca para Serviços e mostra "Reparo e laboratório";
  - o filtro "Veterinária" mostra "Vet-MR Grande" e esconde "Magnifico Open";
  - as abas de etapa: clicar em "Laboratório" marca `aria-selected` e mostra o texto dessa etapa;
  - não há `canvas`.
  - Com `matchMedia` falso, `home-light.test.tsx` e os demais testes da home passam sem mudança.
- [ ] **Passo 2:** rodar e ver falhar.
- [ ] **Passo 3:** implementar. O CSS sai da maquete (`.hero`, `.band`, `.need`, `.seg`, `.chips`, `.list`, `.steps`, `.card`, `.rail`, `.vid`).
- [ ] **Passo 4:** rodar e ver passar; rodar toda a bateria.
- [ ] **Passo 5:** commit "feat(mobile): home do celular (atalhos, catalogo, etapas e videos)".

### Tarefa 4: kit das páginas internas no celular

**Arquivos:**
- Modificar: `PageHero.tsx`, `PageShell.tsx`, `SpecTable.tsx`, `CompareTable.tsx`, `src/pages/solucoes/MagnificoPage.tsx` (trava só no computador)
- Criar: `src/components/page/SectionTabs.tsx`, `src/styles/page-mobile.css` (importado em `PageShell.tsx` e em `MagnificoPage` se ela não usar o shell)
- Teste: `src/test/page-mobile.test.tsx`

**Comportamento:**
- **PageHero:**
  - acrescenta um link "‹ {penúltima migalha}" (classe `page-back`) que só aparece no celular; a trilha some no celular;
  - celular:
    - mídia acima do texto, em cartão `--sand-100` de raio 24 px (`object-fit: contain` para recorte de equipamento, `cover` para foto de cena);
    - h1 de 32 px;
    - lead de 17 px;
    - botões em largura total, empilhados.
- **SectionTabs:**
  - montado no `PageShell`, só no celular;
  - lê as seções `.page-section` (e `.mag-scene`) que têm `h2`;
  - dá um `id` a quem não tem (slug do título, sem acento, sem repetir);
  - se houver 3 ou mais, mostra uma barra de chips fixa sob o cabeçalho (`top: 60px`), visível só depois que o hero sai da tela;
  - o chip ativo segue a seção visível (IntersectionObserver);
  - clicar rola até a seção, com `scroll-margin-top` de 120 px;
  - `nav` rotulado "Nesta página".
- **SpecTable:**
  - no celular mostra 6 linhas e um botão "Ver as N linhas da ficha" (N = total), que expande e vira "Mostrar menos";
  - linhas como rótulo e valor em grade de 42%/1fr;
  - fonte sempre visível;
  - no computador, tabela inteira, sem botão.
- **CompareTable no celular:**
  - em vez da tabela com rolagem, um cartão por linha (`row.label` como título);
  - dentro, cada coluna como rótulo e valor;
  - quando o valor é porcentagem pura (`/^\d+(,\d+)?%$/`), uma barra com essa largura;
  - valor não numérico fica só em texto;
  - a fonte continua.
- **CSS só de celular**, no `page-mobile.css`:
  - `.page-section`:
    - preenchimento de 32 px 20 px;
    - h2 de 24 px;
    - intro de 16–17 px;
  - `.page-cards`:
    - vira lista de linhas (miniatura de 60 px, título de 17 px, meta ou corpo em até 2 linhas, seta);
    - cards sem imagem ficam como linhas de texto;
  - `.page-facts`: três cartões `--wash` lado a lado (2 colunas se houver 4);
  - `.page-points`: marcador laranja, texto de 16 px;
  - `.page-faq`: alvos de 54 px;
  - triagem (`.triage`):
    - linhas compactas: hexágono como miniatura, título e corpo em até 2 linhas;
    - a linha inteira clicável pelo botão do WhatsApp (`::after` cobrindo a linha);
    - link secundário e "Etapa" escondidos;
    - o link "Ver todos os canais" continua;
  - `.page-channels`: linhas.
- **MagnificoPage:** a cena presa (`pin`) só existe com `desktop` verdadeiro; no celular os três dados entram como no modo leve.

- [ ] **Passo 1: testes que falham** (com `matchMedia` verdadeiro, na rota `/solucoes/magnifico-open` e em uma de serviço):
  - link "‹ Ressonância magnética" presente;
  - `nav` "Nesta página" com ao menos 3 links;
  - a ficha mostra o botão "Ver as 14 linhas da ficha" e, ao clicar, mostra "Recursos";
  - a cobertura mostra a barra de "100%" e nenhuma barra para "parte relevante".
  - Com `matchMedia` falso, a tabela de comparação e a ficha continuam como hoje (testes existentes verdes).
- [ ] **Passo 2:** rodar e ver falhar.
- [ ] **Passo 3:** implementar.
- [ ] **Passo 4:** rodar e ver passar; rodar toda a bateria.
- [ ] **Passo 5:** commit "feat(mobile): kit das paginas internas no celular".

### Tarefa 5: conferência visual, revisão e prévia

- [ ] Capturar em 390×844 (`isMobile`, `hasTouch`), no build local servido, as rotas:
  - `/`
  - `/solucoes`
  - `/solucoes/ressonancia-magnetica`
  - `/solucoes/magnifico-open`
  - `/solucoes/o-scan-smart`
  - `/solucoes/careverse`
  - `/servicos`
  - `/servicos/reparo`
  - `/empresa`
  - `/contato`
  - `/ouvidoria`
  - `/blog`
  - `/blog/<um post>`
  - `/politica-de-privacidade`
- [ ] Em cada uma, conferir:
  - `scrollWidth <= 390`;
  - nenhum erro no console;
  - a barra fixa não cobre conteúdo no fim;
  - altura da home ≤ 7 telas.
- [ ] Corrigir o que aparecer, numa rodada só, e conferir de novo uma vez.
- [ ] Capturar 1366 px da home e de uma interna para provar que o computador não mudou.
- [ ] Rodar toda a bateria, o lint e o build.
- [ ] Revisão final única (skill `revisao-final`).
- [ ] Push de `reinvencao/fase-0-1` e conferência da prévia no endereço fixo da branch.
