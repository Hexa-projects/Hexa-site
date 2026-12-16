# Formulário de contato antes do WhatsApp (desenho curto)

Data: 2026-12-16. Status: aguardando aprovação do Lucas.

## Intenção
Hoje cada assunto da triagem ("Quero um equipamento", "Preciso de manutenção", "Tenho uma peça para reparo") abre o WhatsApp direto, e nada fica registrado. O Lucas quer um formulário curto antes, como o do site antigo, para:
- filtrar e registrar o lead no HexaOS (CRM), servindo às automações de lá;
- dar à Melissa (SDR com IA) os dados do lead;
- depois levar a pessoa ao WhatsApp da Melissa.

## Caminho escolhido: A
O formulário grava no HexaOS pelo caminho que já existe e abre o WhatsApp com um resumo do que a pessoa escreveu. Assim a Melissa lê o contexto na primeira mensagem, sem depender da integração CRM → SDR.

### Abordagens consideradas
- **A (escolhida):** site → função na Vercel → entrada `site_form` da `meta-lead-webhook` (card no Funil de Marketing) → WhatsApp com resumo. Não muda o SDR.
- **B:** A + ensinar o SDR a puxar o card pelo telefone quando o lead escreve primeiro. Mais completo, mas mexe na Melissa em produção; fica para depois.
- **C:** só montar a mensagem do WhatsApp, sem CRM. Descartada: o Lucas quer os dados no HexaOS.

## Como funciona hoje (levantado no código, só leitura)
- A `meta-lead-webhook` do HexaOS já trata qualquer `external_id` não numérico como formulário do site (`site_form`). Ela:
  - cria o lead;
  - cria o card no Funil de Marketing, etapa "Novo lead", com a fonte "Site" e o responsável padrão (`META_LEADS_DEFAULT_OWNER_ID`).
- Ela aceita os nomes de campo do formulário sem mudança de código:
  - `full_name`, `whatsapp`, `email`, `empresa`, `objetivo` (vira a "necessidade" do card) e `form_name`;
  - as UTMs;
  - qualquer campo extra, como `mensagem`, vai para os campos personalizados.
- O card nessa etapa, com telefone, entra sozinho na fila para o SDR. Hoje o SDR está configurado para começar em modo sombra, então segura o lead e não começa conversa. Não conferi o valor em produção.
- O SDR ainda não reconhece o card quando o lead escreve primeiro. Por isso vai o resumo no WhatsApp.

## O que muda no site
1. **Triagem:** os cartões continuam como escolha do assunto. O botão "Conversar pelo WhatsApp" vira **"Falar com a equipe"** e abre o formulário numa janela (no celular, em tela cheia), já com o assunto escolhido.
2. **Campos:**
   - Nome*, WhatsApp com DDD*, E-mail*, Empresa ou instituição*;
   - Assunto*: os 3 da triagem, já marcado e trocável;
   - Mensagem: opcional, até 500 caracteres, com o aviso "não inclua dados de pacientes";
   - consentimento LGPD*, com o texto versionado;
   - campo armadilha invisível.
3. **Botão "Contatar":**
   - valida;
   - envia;
   - abre o WhatsApp da Melissa (número geral do site) na mesma aba, com a mensagem pronta: "Olá! Sou {nome}, da {empresa}. Assunto: {assunto}. {mensagem} (Enviei meus dados pelo site.)".
   - Se o envio falhar, segue para o WhatsApp do mesmo jeito, com o mesmo texto, e o lead não se perde.
4. **Prévia** (vercel.app, localhost): o formulário aparece, o envio fica desligado e aparece o aviso de prévia, como no Careverse e na Ouvidoria.
5. **Função `api/site-lead` na Vercel** (projeto hexa-site), no padrão do `careverse-site/api/_lead-core.js`. Ela:
   - aceita só a origem `www.hexamedical.com.br` / `hexamedical.com.br`;
   - aceita corpo de até 16 KB;
   - descarta em silêncio quando a armadilha vem preenchida ou o envio leva menos de 3 s;
   - valida os campos;
   - monta o `external_id` `site-contato-{uuid}`, gerado quando o formulário abre (o reenvio não duplica);
   - repassa à `meta-lead-webhook` com o segredo no cabeçalho;
   - não grava nome, telefone nem e-mail nos logs.
6. **Política de privacidade:** o trecho de contato passa a dizer que o formulário grava os dados no CRM da Hexamedical para contato comercial.

## Fora do escopo agora
- WhatsApp do topo, botão flutuante e barra do celular continuam abrindo o WhatsApp direto (atalho rápido). Dá para mudar depois.
- Mudanças no SDR (caminho B), no contrato CRM → SDR e na `meta-lead-webhook`.
- Site Vet: o formulário vale onde a triagem aparece, inclusive no Vet, se a triagem de lá usar o mesmo componente.

## Riscos
- **Proteção contra spam:** a `meta-lead-webhook` não limita envios por IP. A proteção fica na função da Vercel (origem, armadilha, tempo mínimo). Captcha só se aparecer spam.
- **Conversa em dobro:** se o SDR estiver com início automático ligado, a Melissa pode também iniciar uma conversa com o lead. Vale conferir a configuração antes de publicar.

## Autorizações necessárias (nada disso é feito sem o Lucas)
1. **Variáveis da Vercel no projeto hexa-site:**
   - `HEXAOS_SITE_LEAD_ENDPOINT`, com o endereço da `meta-lead-webhook`;
   - `HEXAOS_SITE_LEAD_SECRET`, com o mesmo valor de `META_LEAD_WEBHOOK_SECRET`. Esse valor é segredo: o Lucas cola no painel da Vercel, e o Claude não digita segredos.
2. Um lead de teste em produção, marcado como teste e removido depois, e a conferência do card no funil.
3. Publicar o site.

## Ficou com o construtor
O texto exato das mensagens de erro e de sucesso, o desenho da janela no padrão visual do site e os testes.
