# Página de contato completa e cópia por e-mail: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A página `/contato` passa a ter o formulário aberto e um bloco com os dados da empresa. Cada envio grava no CRM, como hoje, e manda uma cópia para `contato@hexamedical.com.br` por uma função nova do HexaOS.

**Architecture:**
- **HexaOS** (repo `hexa-flow-insight`, worktree `C:\Users\lucas\Projetos\Hexamedical\.worktrees\hexaos-site-contato-email`, branch `feat/site-contato-email`): ganha a função `site-contact-email`. As regras puras ficam num módulo `_shared`, testado com vitest, e o e-mail sai pelo Microsoft Graph como na `ouvidoria-public`.
- **Site** (branch `site/contato-pagina-2026-12-17`): `api/site-lead` chama essa função depois de gravar o lead. O formulário vira um componente reutilizado na janela e na página, e os dados da empresa ficam em `company.ts`.

**Tech Stack:**
- Site: Vite, React 18 e TypeScript, testado com Vitest e Testing Library. As funções da Vercel são Node.
- HexaOS: Edge Function em Deno, com Vitest para os módulos puros.

**Spec:** `docs/superpowers/specs/2026-12-17-pagina-de-contato-design.md`

## Global Constraints
- **Destino:** o e-mail vai sempre para `contato@hexamedical.com.br`, e o "Responder" leva ao e-mail do cliente.
- **Autenticação:** cabeçalho `x-hexaos-webhook-secret`, conferido contra `META_LEAD_WEBHOOK_SECRET`. Não se cria segredo novo.
- **Envio do e-mail:** usa as variáveis `MS_GRAPH_TENANT_ID`, `MS_GRAPH_CLIENT_ID`, `MS_GRAPH_CLIENT_SECRET` e `MS_GRAPH_SENDER`.
- **Falha do e-mail nunca falha o lead:** `api/site-lead` responde `{ok:true}` sempre que o HexaOS gravou.
- **Logs:** nunca levam nome, telefone, e-mail ou mensagem.
- **Endereço:** Av. Dr. José Fornari, 1236, Ferrazópolis, São Bernardo do Campo/SP, CEP 09790-400.
- **Identificação legal:** razão social `DDZ Equipamentos e Serviços Ltda`, CNPJ `26.777.216/0001-51`.
- **Redes sociais:** `https://www.instagram.com/hexamedical`, `https://www.youtube.com/@hexamedical` e `https://www.facebook.com/hexamedical`.
- **Fora da página:** telefone para ligar, mapa e LinkedIn.
- **Copy:** nunca escrever "Futuremed" no site.

## Review Focus
1. Mensagem com HTML ou script deve chegar escapada no e-mail, sem virar marcação.
2. Se a Microsoft cair ou demorar, o cliente ainda recebe `{ok:true}` e segue para o WhatsApp sem esperar mais de cerca de 6 s pelo e-mail.
3. Duas cópias do formulário na mesma página (aberto e janela) não podem repetir `id`; os rótulos precisam continuar ligados aos campos certos.
4. Um envio sem o segredo, ou com segredo errado, recebe 401 e não manda e-mail.
5. No celular a 390 px, as duas colunas viram uma, sem rolagem horizontal.

---

### Task 1: Função `site-contact-email` no HexaOS
**Files:**
- Create: `supabase/functions/_shared/site-contact-email.ts`
- Create: `supabase/functions/site-contact-email/index.ts`
- Modify: `supabase/config.toml`, acrescentando `[functions.site-contact-email]` com `verify_jwt = false`
- Test: `src/features/site-contact/site-contact-email.test.ts`

**Interfaces (produz):**
- `parseSiteContact(input: unknown): {ok:true; value:SiteContact} | {ok:false; fields:string[]}`
  - `SiteContact = {assunto, nome, empresa, whatsapp, email, mensagem, contexto, pagina}`, todos strings.
  - Limites: assunto, nome, empresa e email obrigatórios; e-mail válido; whatsapp com 10 a 15 dígitos; nome até 80, empresa até 140, email até 160, mensagem até 500, contexto até 160 e pagina até 2000.
- `buildSiteContactEmail(c: SiteContact): {to:string[]; reply_to:string; subject:string; html:string}`
  - `to` é `["contato@hexamedical.com.br"]` e `reply_to` é `c.email`.
  - O assunto é `[Site] ${assunto} - ${empresa}`, sem quebras de linha e com no máximo 200 caracteres.
- `secretMatches(given: string, expected: string): boolean`: comparação em tempo constante; vazio dá `false`.

- [ ] **Step 1:** escrever os testes:
  - corpo válido gera `to`, `reply_to` e `subject` exatos;
  - `<script>` na mensagem aparece como `&lt;script&gt;` no HTML;
  - quebra de linha na mensagem vira `<br>`;
  - e-mail inválido devolve `fields` contendo `"email"`;
  - mensagem com 501 caracteres devolve `fields` contendo `"mensagem"`;
  - assunto com `\r\n` sai sem quebra;
  - `secretMatches("a","a")` é true, `("a","b")` é false e `("","")` é false.
- [ ] **Step 2:** rodar `npx vitest run src/features/site-contact`. Deve falhar, porque o módulo ainda não existe.
- [ ] **Step 3:** implementar o módulo `_shared` sem APIs do Deno, para o vitest conseguir importar.
- [ ] **Step 4:** implementar `index.ts`.
  - CORS não é necessário: quem chama é o servidor da Vercel.
  - Aceita só POST; corpo acima de 16 KB recebe 413.
  - Segredo errado → 401; dados inválidos → 422 `{ok:false,fields}`.
  - O `sendEmail` via Graph copia o padrão de `ouvidoria-public/index.ts` (token e depois `/users/{sender}/sendMail`, `saveToSentItems:true`, até 2 tentativas).
  - Respostas: 200 `{ok:true}`; 502 `{ok:false,error:"email"}`; 500 se faltar configuração.
  - Os logs registram só códigos de erro.
- [ ] **Step 5:** rodar os testes e confirmar que passam. Commitar no HexaOS.

### Task 2: `api/site-lead` chama a cópia por e-mail
**Files:** `src/server/siteLead.ts`, `src/server/siteLeadHandler.ts`, `src/test/site-lead-core.test.ts`, `src/test/site-lead-handler.test.ts`

**Interfaces:**
- Consome o contrato do corpo da Task 1.
- Produz `buildContactEmailBody(lead: SiteLead): {assunto,nome,empresa,whatsapp,email,mensagem,contexto,pagina}`.
  - `assunto` é `SUBJECTS[lead.subject]`, `whatsapp` é `lead.phone`, `contexto` é `lead.topic` e `pagina` é `lead.pageUrl`.

- [ ] **Step 1:** escrever os testes do handler:
  - HexaOS 200 com `HEXAOS_SITE_CONTACT_EMAIL_ENDPOINT` definido: duas chamadas, a segunda para o endereço do e-mail, com o mesmo segredo e o corpo de `buildContactEmailBody`;
  - a chamada do e-mail devolvendo 502 ou estourando ainda responde 200 `{ok:true}`;
  - sem a variável do e-mail, uma chamada só e resposta 200;
  - HexaOS 500: nenhuma chamada de e-mail e resposta 502.
- [ ] **Step 2:** rodar os testes e ver que falham.
- [ ] **Step 3:** implementar `buildContactEmailBody` e, no handler, a chamada depois do `upstream.ok`, com timeout de 6000 ms em `try/catch`. O log registra só `"site-lead: cópia por e-mail falhou"` com o status ou o nome do erro.
- [ ] **Step 4:** rodar `node node_modules/vitest/vitest.mjs run src/test/site-lead-core.test.ts src/test/site-lead-handler.test.ts` e confirmar que passam. Commitar.

### Task 3: Formulário reutilizável e página `/contato`
**Files:**
- Create: `src/components/home/SiteLeadForm.tsx`
- Modify:
  - `src/components/home/SiteLeadDialog.tsx`
  - `src/pages/empresa/ContatoPage.tsx`
  - `src/data/pages/company.ts`
  - `src/styles/site-lead.css`
- Create: `src/components/page/CompanyInfo.tsx`
- Test: `src/test/site-lead-form.test.tsx` e `src/test/company-pages.test.tsx`

**Interfaces:**
- `SiteLeadForm` recebe `SiteLeadOptions` mais:
  - `topic: LeadTopic | null`: o assunto inicial e a frase do cartão; `null` usa o assunto `"comprar"` e `defaultOpening`;
  - `beforeGo?: () => boolean`: chamado depois do envio e antes de `go`; `false` cancela;
  - `submitLabel?: string`.
- O formulário conta o tempo de preenchimento a partir do primeiro foco num campo (`onFocusCapture`). Assim a janela e a página usam a mesma regra dos 3 s.
- `SiteLeadDialog` mantém a API atual e passa a renderizar `SiteLeadForm` com `beforeGo` (se a janela fechou, devolve `false`; senão fecha e devolve `true`).
- Em `company.ts`:
  - `COMPANY = {legalName, cnpj, address: {street, district, city, cep}, socials: [{label, href}]}`;
  - `LEGAL_ENTITY_NAME = "DDZ Equipamentos e Serviços Ltda (Hexamedical)"`;
  - `LEGAL_ENTITY_CNPJ = "26.777.216/0001-51"`;
  - `contactPage` ganha `formTitle: "Envie sua mensagem"`, `formIntro` e `companyTitle: "A Hexamedical"`.
- `CompanyInfo` mostra endereço, CNPJ e razão social, e-mail comercial, WhatsApp, horário e redes sociais (ícones do lucide com `aria-label`).

- [ ] **Step 1:** escrever os testes:
  - `/contato` tem um formulário fora de `.lead-dialog`, com os rótulos Nome, WhatsApp com DDD, E-mail, Empresa ou instituição e Mensagem;
  - o bloco "A Hexamedical" contém o endereço, o CEP, o CNPJ e os três links sociais com os `href` exatos;
  - os ids da página são únicos (`new Set(ids).size === ids.length`);
  - ao enviar o formulário aberto, `fetch` é chamado com `subject: "comprar"` e `go` com o link do WhatsApp;
  - os 15 testes atuais da janela continuam passando, depois de ajustados ao novo início da contagem de tempo, se for preciso.
- [ ] **Step 2:** rodar os testes e ver que falham.
- [ ] **Step 3:** implementar, extraindo o formulário da janela sem mudar o comportamento dela.
  - Layout em duas colunas (`.contact-split`, com o formulário à esquerda); abaixo de 900 px vira uma coluna.
  - Depois vêm a triagem (com o título atual) e a Ouvidoria. A seção "WhatsApp, e-mail e horário" sai, porque o conteúdo dela passa para o `CompanyInfo`.
- [ ] **Step 4:** rodar a suíte inteira com `node node_modules/vitest/vitest.mjs run` e confirmar que passa. Commitar.

### Task 4: Rodapé e Política de Privacidade
**Files:** `src/components/layout/Footer.tsx`, a CSS do rodapé, `src/data/pages/company.ts` e `src/test/company-pages.test.tsx` (ou o teste do rodapé)

- [ ] **Step 1:** escrever os testes:
  - o rodapé mostra o endereço com o CEP e os três links sociais;
  - a política mostra "CNPJ 26.777.216/0001-51", "Atualizada em 17 de dezembro de 2026" e o trecho de que uma cópia do formulário vai por e-mail à equipe pela Microsoft 365;
  - a Microsoft aparece na lista de serviços.
- [ ] **Step 2:** implementar. `LEGAL_NOTICE.privacidade` passa a "Atualizada em 17 de dezembro de 2026."
- [ ] **Step 3:** rodar a suíte, o ESLint e o build, e confirmar que passam. Commitar.

### Task 5: Revisão, prévia e publicação
- [ ] Rodar a revisão final (`revisao-final`) sobre os dois diffs e corrigir o que for apontado.
- [ ] Na prévia, a 1440 e a 390 px: conferir layout, ids e o envio desligado com o aviso de prévia.
- [ ] Com autorização:
  - publicar a função no HexaOS;
  - criar `HEXAOS_SITE_CONTACT_EMAIL_ENDPOINT` na Vercel (Production e Preview);
  - enviar um lead de teste pela prévia (DDD 00), conferir o card e o e-mail e apagar o card;
  - publicar o site.
