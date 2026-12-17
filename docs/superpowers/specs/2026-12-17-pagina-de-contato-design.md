# Página de contato completa e cópia por e-mail: desenho

**Data:** 2026-12-17. **Pedido do Lucas:** deixar a página `/contato` no modelo da FutureMed, com o formulário aberto na página (a caixa de texto do formulário de 2026-12-16) e mais informações da empresa: endereço, CNPJ, horário, canais e redes sociais. Cada envio também deve chegar por e-mail em `contato@hexamedical.com.br`.

## Por quê
A página só mostrava a triagem por WhatsApp. Quem prefere escrever, ou quer saber onde a empresa fica antes de falar com ela, não achava isso. A cópia por e-mail garante que alguém da equipe veja cada contato, mesmo que o CRM ou a SDR não o peguem.

## Objetivos
- Formulário aberto na própria página `/contato`, com os mesmos campos e as mesmas regras do formulário de 2026-12-16.
- Cada envio grava o lead no CRM, como hoje, e manda uma cópia por e-mail para `contato@hexamedical.com.br`. O "Responder" do e-mail vai para o cliente.
- Bloco "A Hexamedical" com endereço, CNPJ e razão social, e-mail, WhatsApp, horário e redes sociais.
- Rodapé do site com o endereço e as redes sociais, como no modelo.

## Não objetivos
- Telefone para ligar: continua fora, como o Lucas pediu em 2026-12-16.
- Mapa embutido: o modelo não tem, e um mapa traria cookies de terceiros.
- Página da empresa no LinkedIn: não foi achada.
- Site Vet: a página de contato dele não muda.

## Antiobjetivos
- O e-mail nunca pode impedir o lead de ser gravado. Se o e-mail falhar, o cliente segue normalmente e o lead fica no CRM.
- Não copiar a senha da conta Microsoft para a Vercel.
- Não mexer na `meta-lead-webhook`.

## Dados da empresa (fontes)
| Dado | Valor | Fonte |
|---|---|---|
| Razão social e CNPJ | DDZ Equipamentos e Serviços Ltda, 26.777.216/0001-51, nome fantasia Hexamedical | Receita Federal, pela BrasilAPI |
| Endereço exibido | Av. Dr. José Fornari, 1236, Ferrazópolis, São Bernardo do Campo/SP, CEP 09790-400 | Guia comercial, com o mesmo CNPJ e o CEP conferido no ViaCEP. Escolhido pelo Lucas em 2026-12-17. |
| Instagram | instagram.com/hexamedical | Conta conectada (perfil oficial) |
| YouTube | youtube.com/@hexamedical | Descrição "Canal oficial da Hexamedical" |
| Facebook | facebook.com/hexamedical | Página "HexaMedical, São Bernardo do Campo SP" |
| Horário, WhatsApp e e-mail comercial | Os que já estão no site | `src/data/pages/company.ts` |

## Caminhos considerados para o e-mail
- **A (escolhido pelo Lucas):** uma função nova no HexaOS, `site-contact-email`, manda o e-mail pela conta Microsoft da empresa, como a `ouvidoria-public`. A função do site (`api/site-lead`) a chama depois de gravar o lead.
  - A senha da Microsoft fica só no HexaOS.
  - A função de leads não muda.
- **B:** mandar o e-mail de dentro da `meta-lead-webhook`. Descartado: é a função por onde entram todos os leads de marketing.
- **C:** a Vercel manda o e-mail sozinha. Descartado: a senha da Microsoft teria que ser copiada para a Vercel.

## Como fica
### HexaOS: função `site-contact-email`
- Aceita só `POST` com o cabeçalho `x-hexaos-webhook-secret`, conferido contra o `META_LEAD_WEBHOOK_SECRET` que já existe. Não precisa de segredo novo e `verify_jwt` fica desligado.
- **Corpo recebido:** `assunto`, `nome`, `empresa`, `whatsapp`, `email`, `mensagem`, `contexto`, `pagina`. Os mesmos limites de tamanho do site valem de novo aqui, e todo texto é escapado no HTML.
- **E-mail enviado:**
  - destino `contato@hexamedical.com.br`, com o "Responder" indo para o e-mail do cliente;
  - remetente `MS_GRAPH_SENDER`, usando as variáveis `MS_GRAPH_*` da Ouvidoria;
  - assunto `[Site] {assunto} - {empresa}`.
- **Respostas:** 200 quando o e-mail sai, 401 com segredo errado, 422 com dados inválidos e 502 quando a Microsoft falha.
- Os logs não guardam dados pessoais.

### Site: função `api/site-lead`
- Depois que o HexaOS aceita o lead, chama a `site-contact-email` com prazo curto.
  - O endereço vem da variável `HEXAOS_SITE_CONTACT_EMAIL_ENDPOINT`.
  - Se a variável não existir, ou se o e-mail falhar, a resposta continua `{ok:true}` e o log registra só o código do erro.
- Se a gravação no HexaOS falhar, a função não manda e-mail. A pessoa segue para o WhatsApp, como hoje.

### Site: página `/contato`
De cima para baixo:
1. Topo, como hoje.
2. Duas colunas:
   - **"Envie sua mensagem":** o formulário aberto (assunto, nome, WhatsApp, e-mail, empresa, mensagem e consentimento) e o botão **Contatar**. O comportamento é o mesmo do formulário em janela: grava, manda a cópia e abre o WhatsApp com o resumo.
   - **"A Hexamedical":** endereço, CNPJ e razão social, e-mail comercial, WhatsApp, horário e redes sociais.
   - No celular, uma coluna embaixo da outra, com o formulário primeiro.
3. A triagem por assunto ("Fale com a equipe certa"), que continua abrindo o formulário em janela.
4. A Ouvidoria.

O formulário vira um componente só (`SiteLeadForm`), usado na janela e na página, para não duplicar regras.

### Rodapé
Ganha o endereço e os ícones das três redes sociais.

### Política de Privacidade e dados legais
- `LEGAL_ENTITY_NAME` e `LEGAL_ENTITY_CNPJ` passam a ser preenchidos, e o controlador aparece com o CNPJ.
- A seção do formulário de contato diz que uma cópia vai por e-mail à equipe, pela conta Microsoft 365 da empresa.
- A Microsoft entra na lista de serviços usados.
- A data da política muda para 17 de dezembro de 2026.

## Decisões minhas (para o Lucas conferir)
- O e-mail exibido na página continua `comercial@hexamedical.com.br`. O `contato@` recebe as cópias, mas não aparece na página. Basta pedir para trocar.
- O formulário aberto mantém o mesmo final do formulário em janela: grava e abre o WhatsApp. Não há tela de "mensagem enviada" sem WhatsApp.
- O endereço não leva sala ou complemento. Se houver, o Lucas avisa.

## Fica para quem constrói
Os textos curtos de título e apoio, os ícones das redes (lucide), o espaçamento e o comportamento em telas médias, seguindo o estilo atual do site.

## Publicação (só com autorização)
1. Publicar a função `site-contact-email` no projeto HexaOS. É um deploy de função nova e não mexe em banco.
2. Criar `HEXAOS_SITE_CONTACT_EMAIL_ENDPOINT` na Vercel. É só um endereço, sem segredo, e eu mesmo crio.
3. Testar na prévia com um contato marcado como teste: conferir o card, conferir o e-mail em `contato@` e apagar o card.
4. Publicar o site.
