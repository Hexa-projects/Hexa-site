# Site mais comercial e Carreta da Saúde — desenho

Data: 2026-12-17 · Pedido: avaliação comercial do site feita pelo agente do CEO (P0/P1/P2) e o destaque da Carreta da Saúde na home, com imagem e vídeo. O Lucas respondeu que a Hexamedical **monta e vende** a carreta e disse "pode seguir completamente". Por isso as escolhas abaixo são minhas, com o motivo de cada uma.

## Intenção
O site deve mostrar primeiro o que o cliente ganha em cada caso e deixar a técnica para depois. Quem chega precisa se reconhecer em poucos segundos ("isso é para mim") e ter um próximo passo concreto, como um estudo de viabilidade ou um orçamento da unidade móvel.

## Objetivos desta entrega
1. **Carreta da Saúde:**
   - primeiro slide do carrossel da home;
   - bloco próprio na home com o vídeo de 30 s;
   - página `/solucoes/unidade-movel`;
   - entrada no menu de Ressonância Magnética e no hub de Soluções.
2. **Roteador "Comece pelo seu caso" na home**, logo depois do bloco da carreta (computador e celular), com seis cartões:
   - Clínicas de imagem;
   - Ortopedia;
   - Prefeituras e interior (unidade móvel);
   - Cardiologia com IA (Careverse);
   - Veterinária;
   - Preciso de manutenção.
3. **Páginas de nicho** `/solucoes/ortopedia` e `/solucoes/clinicas-de-imagem`. A ordem de cada uma é: dor, a conta, equipamento indicado, serviço, perguntas frequentes e CTA com entrega.
4. **Calculadora "A conta"** nas páginas de nicho. O visitante digita exames por mês e o valor médio por exame, no formato brasileiro (ponto de milhar, vírgula decimal; exames de 1 a 100.000, valor de R$ 0,01 a R$ 1.000.000), e vê a receita estimada por mês e em 12 meses. O botão "Receber o estudo de viabilidade" abre o formulário de contato e leva os números digitados na mensagem do WhatsApp e no assunto que vai para o lead e o e-mail.
5. **CTAs por página:**
   - tirar "projeto da sala" onde não cabe (HexAI, Careverse, bombas injetoras, radiografia, densitometria) e trocar por uma entrega concreta;
   - manter "projeto da sala" nas páginas de ressonância, onde faz sentido.
6. **Tabela comparativa de RM:** a linha "Alimentação" sai, porque a Esaote não informa esse dado do G-scan Open. O campo do G-scan passa a dizer "informado na proposta técnica" no lugar de "sob consulta".

## Fora desta entrega (dependem do Lucas ou do CEO)
- **Clientes com nome:**
  - InMED/Santa Inês, Sertão Saúde, Unirad, Hospital de Brusque;
  - Pedra Branca;
  - só com autorização escrita de cada um.
- **Página Empresa:** foto e nome do CEO e da liderança.
- **Selos:** registro Anvisa e distribuição oficial Esaote, só com o documento em mãos.
- **SLA e tempo de atendimento:** só com números medidos.
- **Páginas de Cardiologia, Neurologia e Hospitais:** a próxima onda, no mesmo molde das de nicho.
- **Isca em PDF e pauta comercial do blog.**
- **Páginas prontas para buscadores:** hoje toda rota entrega o mesmo HTML vazio e o conteúdo só aparece depois do JavaScript, então robôs simples e prévias de link não veem o texto. Fica para um trabalho próprio, porque mexe no build e na hospedagem.

## Anti-objetivos (o que tornaria isto um fracasso mesmo funcionando)
- **Números sem fonte:**
  - nenhum exemplo de receita ("70 exames a R$ 900");
  - nenhum número de pacientes, cidades ou exames da carreta;
  - nenhum custo ou margem.
  - A calculadora não tem valor padrão: os números são sempre do visitante.
- **Promessas:**
  - nenhuma promessa clínica ("previne infarto", "sem claustrofobia");
  - nenhuma promessa de retorno ou payback garantido.
- **Nomes:** nenhum cliente ou local com nome. Pedra Branca não entra.
- **Fatos não confirmados:** nada de "primeira blindagem retrátil do mundo".
- **Desempenho:** o vídeo não pode pesar a primeira carga. Só baixa quando a pessoa aperta o play (`preload="none"` com capa).
- **Concorrente:** nunca citar o nome do site concorrente usado como referência.

## Fatos com fonte (Carreta)
Fonte: `Marketing/estudio-video/carreta-saude-institucional/COPYS.md` (fatos conferidos em 2026-11-17) e resposta do Lucas em 2026-12-17.
- A Carreta da Saúde é uma unidade móvel de ressonância magnética: em vez de o paciente viajar até um centro de exames, o exame vai até a cidade.
- A bordo:
  - Magnifico Open, da Esaote: aberta, de corpo inteiro, ímã permanente de 0,4 T, sem hélio;
  - blindagem de radiofrequência retrátil, feita para sistemas móveis;
  - sala de controle.
- Parceiros:
  - BrasilTruck: estrutura da unidade;
  - Job Dianno–Xeque-Mate: integração e representação;
  - MRInsite: blindagem de RF retrátil;
  - Hexamedical: tecnologia de ressonância.
- A Hexamedical monta e vende a unidade (Lucas, 2026-12-17). A instalação e a manutenção da ressonância são feitas pela equipe técnica da Hexamedical, o mesmo serviço que o site já descreve para a linha Esaote.
- Público: secretarias de saúde, prefeituras, consórcios e operadores de saúde.

## Fatos com fonte (páginas de nicho)
Só os dados que já estão no site, vindos da Esaote e da base comercial:
- O-scan SMART: extremidades, a partir de 9 m², menos de 1 kW;
- S-scan Open: musculoesquelético amplo e coluna, a partir de 20 m², sem hélio;
- G-scan Open: coluna e articulações deitado ou com carga, a partir de 23 m², menos de 3 kW;
- Magnifico Open: corpo inteiro, 0,4 T, sem hélio, cerca de 20 m², até 3 kW;
- SwiftMR, Careverse e VUNO: frases já publicadas nas páginas da HexAI;
- serviços: instalação, manutenção, contratos, laboratório, 5 unidades e 16 anos, como na home.

Benefícios qualitativos, sem número, são permitidos. Exemplos: "o paciente faz o exame e segue o tratamento na mesma clínica" e "deixar de mandar exame para fora".

## Abordagens consideradas
- **A (escolhida): páginas novas no kit de páginas internas já existente**, com dados em `src/data/pages/*`. A home ganha duas seções novas (roteador e carreta) e um slide. Reaproveita `PageShell`, `PageHero`, `PageSection`, `CardGrid`, FAQ e `PageContact`/`SiteLeadDialog`. É o menor risco e segue o padrão do projeto.
- **B: refazer a home inteira em torno do roteador**, sem o carrossel. É mais forte comercialmente, mas joga fora o carrossel aprovado em 2026-12-14 e exige novo aval visual.
- **C: só trocar textos.** É barato, mas não entrega a carreta, os nichos nem a calculadora, que são o centro da avaliação.

## Como fica

**Home, no computador e no celular (`MobileHome`):**
1. **Carrossel:** o primeiro slide passa a ser a Carreta da Saúde.
   - Imagem paisagem `03` em webp.
   - Título "Carreta da Saúde".
   - Lead: "Unidade móvel de ressonância magnética: o exame vai até a cidade."
   - CTA "Conheça a unidade móvel".
2. **Bloco da carreta:**
   - Título "Ressonância onde não há ressonância".
   - Duas ou três frases com os fatos.
   - Vídeo 16:9 com capa e play.
   - Botões "Levar a unidade móvel para a minha região" (abre o formulário com o assunto Carreta da Saúde) e "Ver a unidade móvel".
3. **Roteador "Comece pelo seu caso":**
   - Frase: "Ressonância, imagem e serviço técnico com a mesma equipe, do projeto à manutenção."
   - Seis cartões, cada um com uma linha de benefício.
4. **O resto da home continua igual:** Quem vende também instala e conserta, especialidades, serviços, marcas, vídeos e triagem.

**`/solucoes/unidade-movel`:**
- Topo com a imagem.
- "Para quem é".
- "O que vai a bordo".
- "Quem faz": os quatro parceiros, sem logos de terceiros nesta entrega.
- "Como funciona", nesta ordem: conversa e projeto, montagem, entrega e instalação, treinamento e manutenção. O texto de treinamento usa o que o site já diz da Hexamedical.
- O vídeo.
- Perguntas frequentes, sem números.
- CTA "Pedir proposta da unidade móvel".

**`/solucoes/ortopedia` e `/solucoes/clinicas-de-imagem`:**
- Topo com a promessa.
- "O que muda na sua clínica": três benefícios qualitativos.
- "A conta": a calculadora.
- "Equipamento indicado": cartões dos modelos com link para cada página.
- "Do projeto à manutenção": serviços.
- Perguntas frequentes.
- CTA "Receber o estudo de viabilidade".

**Menus:**
- Header: "Unidade móvel (Carreta da Saúde)" entra em Ressonância Magnética.
- Hub de Soluções: ganha os três destinos.
- Sitemap e canonical: atualizados.

## Regras de qualidade
- Testes (vitest) para:
  - o slide;
  - o roteador e os links;
  - o bloco da carreta e o vídeo sem pré-carga;
  - as três páginas;
  - a calculadora: só números positivos, formato em reais, texto de ressalva e números levados para o formulário;
  - as rotas e o sitemap.
- Nada de rolagem horizontal a 390 px.
- Nada de fundo escuro, mantendo o tema branco e laranja.
- Imagens com dimensões declaradas.
- Revisão final (Opus) e prévia nos tamanhos 1440 e 390 antes de pedir para publicar.

## O que fica com quem implementa
Nomes de componentes, CSS e a divisão em arquivos seguem o padrão do kit de páginas. Os textos finais seguem os fatos acima, com tom claro e sem jargão.
