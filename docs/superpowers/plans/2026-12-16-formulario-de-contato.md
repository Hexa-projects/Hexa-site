# Formulário de contato antes do WhatsApp: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Objetivo:** cada assunto da triagem abre um formulário curto. O envio:
- grava o lead no HexaOS, pela entrada `site_form` da `meta-lead-webhook`;
- leva a pessoa ao WhatsApp com um resumo pronto.

**Arquitetura:**
- **Regras puras** (validação, montagem do corpo, texto do WhatsApp) num módulo TS sem dependências: `src/server/siteLead.ts`. O formulário e a função da Vercel usam esse mesmo módulo.
- **Função da Vercel** `api/site-lead.ts`: guarda o segredo e repassa ao HexaOS.
- **Formulário** num `<dialog>` nativo, aberto pela triagem (`ContactTriage`). Usa o mesmo padrão de `openDialog`/`closeDialog` da `CareversePage`.

**Tecnologias:** Vite + React 18 + TS, Vitest (jsdom), funções Node da Vercel (`api/*.ts`, `export default (req, res)`).

**Especificação:** `docs/superpowers/specs/2026-12-16-formulario-de-contato-design.md`

## Regras globais
- **Hosts que enviam:** `www.hexamedical.com.br`, `hexamedical.com.br` e `vet.hexamedical.com.br`. Em outros hosts o envio fica desligado e aparece o aviso de prévia.
- **Corpo para a `meta-lead-webhook`:**
  - `external_id`: `site-contato-{uuid}`, ou `site-vet-contato-{uuid}` no Vet;
  - `full_name`, `whatsapp`, `email`, `empresa`, `objetivo` (rótulo do assunto), `mensagem`;
  - `form_name`: `site-contato` ou `site-vet-contato`;
  - `page_url`, `consentimento_lgpd` (`{ version, at }`), `utm_*` e `created_at`.
- **Consentimento:** versão `site-contato-2026-12`.
- **Limites:**
  - nome com 2 a 80 caracteres;
  - WhatsApp com 10 a 15 dígitos;
  - e-mail válido, com até 160 caracteres;
  - empresa com 2 a 140 caracteres;
  - mensagem com até 500 caracteres;
  - corpo com até 16 KB.
- **Proteção:** armadilha `hp` preenchida ou `elapsed_ms` < 3000 → responde 200 `{ ok: true, status: "accepted" }` sem repassar.
- **Variáveis da Vercel:** `HEXAOS_SITE_LEAD_ENDPOINT` e `HEXAOS_SITE_LEAD_SECRET`. O segredo vai no cabeçalho `x-hexaos-webhook-secret`.
- **Logs:** sem nome, telefone nem e-mail.
- **Texto do WhatsApp:** "Olá! Sou {nome}, da {empresa}. Assunto: {assunto}. {mensagem} (Enviei meus dados pelo site.)". Sem mensagem, a parte `{mensagem}` sai.
- **Falha no envio:** segue para o WhatsApp do mesmo jeito.

## Pontos de atenção na revisão
1. Duplo clique em "Contatar" não pode criar dois envios: o botão trava, e o `external_id` é o mesmo durante a vida do formulário.
2. HexaOS lento: corte em 8 s no navegador e em 12 s na Vercel; depois disso vai ao WhatsApp.
3. Telefone digitado com máscara, `+55` ou espaços: normalizar para dígitos e conferir de 10 a 15.
4. Fechar e reabrir a janela com outro assunto: o assunto marcado muda, e o que já foi digitado continua.
5. Rota `/api/site-lead` não pode cair na reescrita `/(.*)` → `index.html` (conferir na prévia).

---

### Tarefa 1: regras puras (`src/server/siteLead.ts`)
**Arquivos:** criar `src/server/siteLead.ts` e o teste `src/test/site-lead-core.test.ts`.

**Expõe:**
- `SUBJECTS`: `Record<"comprar" | "manter" | "reparar", string>`, com os rótulos "Quero um equipamento", "Preciso de manutenção" e "Tenho uma peça para reparo";
- `SITE_LEAD_CONSENT_VERSION`;
- `type SiteLeadInput`;
- `validateSiteLead(input) → { ok: true; value } | { ok: false; fields: string[] }`;
- `isSilentDrop(input) → boolean`;
- `buildWebhookBody(value, { site: "hexamedical" | "vet", now }) → Record<string, unknown>`;
- `whatsappText(value) → string`;
- `originAllowed(origin, vercelEnv) → boolean`.

- [ ] Testes: casos válidos; cada campo inválido aparece em `fields`; telefone com máscara vira dígitos; corpo com os nomes exatos acima; armadilha e tempo mínimo; texto do WhatsApp com e sem mensagem; origens oficial, prévia e local fora de produção.
- [ ] Rodar o teste e ver falhar; implementar; ver passar; commit.

### Tarefa 2: função da Vercel (`api/site-lead.ts`)
**Arquivos:**
- criar `src/server/siteLeadHandler.ts`, com `handleSiteLead(req, res, { env, fetchImpl })`, testável;
- criar `api/site-lead.ts`, que só importa e chama;
- teste `src/test/site-lead-handler.test.ts`.

**Comportamento:**
- 403 para origem fora da lista;
- 204 no OPTIONS; 405 para outros métodos;
- 500 `server` sem as variáveis;
- 400 para JSON inválido; 413 acima de 16 KB;
- 422 `{ fields }`;
- descarte silencioso;
- repasse com segredo e corte de 12 s;
- 2xx do HexaOS → 200 `{ ok: true }`;
- erro do HexaOS ou rede → 502 `{ ok: false, error: "upstream" }`.

- [ ] Testes com `fetchImpl` falso e `res` falso; implementar; commit.

### Tarefa 3: formulário (`SiteLeadDialog`) e triagem
**Arquivos:**
- criar `src/components/home/SiteLeadDialog.tsx` e `src/styles/site-lead.css`;
- mudar `src/components/home/ContactTriage.tsx`: o botão "Falar com a equipe" abre a janela com o assunto do cartão; o link "Ver …" continua;
- teste `src/test/site-lead-form.test.tsx`.

**Comportamento:**
- campos com `<label>`;
- erros por campo e resumo;
- consentimento com link para `/politica-de-privacidade`;
- em hosts que enviam, `fetch("/api/site-lead")` e depois `window.location.assign(whatsappHref(texto))`;
- em prévia, o aviso de prévia e o botão "Seguir pelo WhatsApp", sem enviar;
- o envio trava o botão;
- `elapsed_ms` conta desde a abertura.

- [ ] Testes: abre com o assunto certo; validação; envio com o corpo esperado (fetch falso); WhatsApp chamado depois do envio, e também quando o envio falha; prévia sem fetch.
- [ ] Atualizar os testes antigos da triagem que procuram "Conversar pelo WhatsApp".
- [ ] Implementar; commit.

### Tarefa 4: política de privacidade
**Arquivos:** `src/data/pages/company.ts` (seção "WhatsApp e e-mail" da política) e o teste de páginas da empresa.

- [ ] Teste: a política cita o formulário de contato, o CRM da Hexamedical e a finalidade de contato comercial.
- [ ] Implementar; commit.

### Tarefa 5: verificação
- [ ] `vitest`, `eslint` e `build`.
- [ ] Prévia em 1440 e 390: a janela abre, valida e mostra o aviso de prévia; `POST /api/site-lead` responde 403 vindo do host da prévia (sem chegar ao HexaOS) e não devolve `index.html`.
- [ ] Revisão final (skill `revisao-final`).
