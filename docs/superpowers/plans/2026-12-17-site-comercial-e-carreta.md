# Site mais comercial e Carreta da Saúde: plano de implementação

**Spec:** `docs/superpowers/specs/2026-12-17-site-comercial-e-carreta-design.md`. Leia-a inteira antes de cada tarefa: os fatos, os anti-objetivos e o "Como fica" estão lá.

**Arquitetura:** usa o kit de páginas internas (`src/components/page/*`, dados em `src/data/pages/*`) e as seções da home (`src/components/home/*`, com o celular em `src/components/home/mobile/*`). O contato usa `SiteLeadDialog` (prop `topic`: `{ title, whatsappText }`, como em `src/data/home.ts` `triage`).

**Stack:** Vite, React 18, TS sem `strictNullChecks`, Vitest e jsdom, lucide-react, CSS próprio.

## Restrições globais
- **Fatos:**
  - só os fatos listados na spec;
  - nenhum número de receita, paciente, cidade ou exame;
  - nenhum nome de cliente ou local;
  - nunca "Futuremed".
- **Tema e layout:** tema branco e laranja (nada de fundo escuro) e nenhuma rolagem horizontal a 390 px.
- **Mídia:** imagens com `width` e `height`. O vídeo usa `preload="none"` com `poster`, controles nativos e `playsInline`. O texto alternativo é em português.
- **Comandos:**
  - testes: `node node_modules/vitest/vitest.mjs run <arquivos>`;
  - lint: `node node_modules/eslint/bin/eslint.js src`;
  - tipos: `node node_modules/typescript/bin/tsc -p tsconfig.app.json --noEmit` (só o erro antigo de `replaceAll` em `wdm-ct-page.test.tsx` é aceito);
  - build: `node node_modules/vite/bin/vite.js build`.
- **Commits:** `git -c user.name=Lucas -c user.email=hexaos@hexamedical.com.br commit`, com mensagem em português e a linha final "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>".
- **Não fazer:** push, deploy, nem commitar `docs/superpowers/plans/relatorios/`.
- **Mídias já no repo:** `public/media/carreta/` com:
  - `carreta-da-saude-2048.webp` e `carreta-da-saude-1280.webp` (2048×1152 e 1280×720);
  - `carreta-da-saude-30s.mp4` (1024×576);
  - `carreta-da-saude-video-capa.webp` (1024×576).

## Pontos de revisão
1. O vídeo não baixa antes do play (`preload="none"`).
2. A calculadora não tem valor padrão, recusa número negativo ou vazio e mostra a ressalva.
3. Rotas novas antes de `/solucoes/:slug`, no sitemap e com canonical.
4. A home do celular (`MobileHome`) também ganha o slide, o roteador e o bloco da carreta.
5. Nenhum texto promete resultado.

---

### Task 1: Carreta da Saúde (slide, bloco na home, página, menu)
- **Dados:** `src/data/pages/mobileUnit.ts` (página e bloco).
- **Slide:** entra em `src/data/banners.ts` como primeiro item, apontando para `/solucoes/unidade-movel`.
- **Componente do bloco:** `src/components/home/MobileUnitSpotlight.tsx`, usado na home do computador logo depois do carrossel e na `MobileHome` no lugar equivalente.
  - O vídeo vem com capa.
  - O botão "Levar a unidade móvel para a minha região" abre o `SiteLeadDialog` com o topic `{ title: "Carreta da Saúde", whatsappText: "Quero conversar sobre a Carreta da Saúde, a unidade móvel de ressonância magnética, para a minha região." }`.
  - O link "Ver a unidade móvel" leva à página.
- **Página:** `src/pages/solucoes/MobileUnitPage.tsx`, na rota `/solucoes/unidade-movel` (antes de `:slug`), com as seções da spec e o `PageContact` ou CTA equivalente.
- **Menu:** item "Unidade móvel (Carreta da Saúde)" em Ressonância Magnética no header, no computador e no celular. Também entra no hub `/solucoes`, no sitemap (`public/sitemap.xml` ou gerador) e nas rotas (`src/data/routes`).
- **Testes:** slide primeiro; bloco com vídeo `preload="none"` e poster; botão abre o formulário com o assunto da carreta; página com os fatos (0,4 T, sem hélio, blindagem retrátil, quatro parceiros); sem número de pacientes e sem "Pedra Branca"; menu e sitemap.

### Task 2: Roteador "Comece pelo seu caso", CTAs por página e tabela de RM
- **Roteador:** `src/components/home/CaseRouter.tsx`, com dados em `src/data/homeSections.ts` (`caseRoutes`). Fica no computador, depois do bloco da carreta, e na `MobileHome`. Tem seis cartões com uma linha de benefício cada:
  - Clínicas de imagem → `/solucoes/clinicas-de-imagem`;
  - Ortopedia → `/solucoes/ortopedia`;
  - Prefeituras e interior → `/solucoes/unidade-movel`;
  - Cardiologia com IA → `/solucoes/careverse`;
  - Veterinária → `vetEntryHref(currentHostname())`;
  - Preciso de manutenção → `/servicos/manutencao`.
- **CTAs:** procurar "projeto da sala" em `src/data` e trocar por entrega concreta nas páginas de HexAI, Careverse, bombas injetoras, radiografia digital e densitometria. Exemplos:
  - "Agendar uma demonstração do Careverse";
  - "Receber a proposta da injetora para o seu equipamento";
  - "Falar com a equipe sobre a sua sala de raio-X".
  - Nas páginas de RM, "projeto da sala" continua.
  - Os testes que checam esses textos são ajustados.
- **Tabela de RM** (`src/data/pages/solutions.ts`, comparativo):
  - tirar a linha "Alimentação";
  - o campo do G-scan Open vira "informado na proposta técnica".
  - Ajustar a FAQ ou os textos que citem a alimentação do G-scan, se houver.
- **Testes:** roteador com seis links certos (computador e celular); nenhum "projeto da sala" nessas cinco páginas; tabela sem "sob consulta".

### Task 3: Páginas Ortopedia e Clínicas de imagem com a calculadora
- **Dados:** `src/data/pages/niches.ts`, com `ortopedia` e `clinicas-de-imagem`.
- **Página:** componente `src/pages/solucoes/NichePage.tsx` (prop `slug`), com rotas explícitas antes de `:slug`, sitemap e canonical.
- **Calculadora:** `src/components/page/ViabilityCalculator.tsx`.
  - Entradas: "Exames por mês" (inteiro > 0) e "Valor médio por exame (R$)" (> 0). Ficam vazias, sem valor padrão.
  - Saída: "Receita estimada por mês" e "em 12 meses", em `toLocaleString("pt-BR", {style:"currency",currency:"BRL"})`.
  - Ressalva fixa: "Conta com os seus números, não é promessa de resultado. Custos, impostos, financiamento e operação entram no estudo de viabilidade."
  - O botão "Receber o estudo de viabilidade" abre o `SiteLeadDialog` com topic `{ title: "Estudo de viabilidade – <Nicho>", whatsappText: "Quero o estudo de viabilidade de uma ressonância para <nicho>." + (se preenchido) " Minha conta: N exames por mês a R$ V por exame." }`.
- **Ortopedia:**
  - promessa: "A ressonância dentro da clínica: o paciente faz o exame e segue o tratamento com você.";
  - modelos: O-scan SMART, S-scan Open e G-scan Open.
- **Clínicas de imagem:**
  - promessa: "Ressonância aberta que cabe na sua estrutura: deixe de mandar exame para fora.";
  - modelos: Magnifico Open e S-scan Open, mais SwiftMR (aceleração, com a frase já publicada na HexAI) e manutenção multimarcas e contratos.
- **Testes:**
  - a calculadora não mostra resultado sem as duas entradas válidas;
  - calcula 70 × 900 = R$ 63.000,00 por mês e R$ 756.000,00 em 12 meses (só no teste, nunca na página);
  - recusa negativo e zero;
  - o botão leva os números no topic;
  - as páginas têm os links dos modelos;
  - rotas e sitemap.
