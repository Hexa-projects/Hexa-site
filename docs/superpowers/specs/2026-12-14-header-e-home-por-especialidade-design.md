# Header por especialidade e home com banners (modelo FutureMed)

Data: 2026-12-14. Pedido do Lucas: "o header está muito compacto, muita coisa num drop-down só"; organizar por especialidade, tópico e setor, no estilo do site da FutureMed, e criar banners (IA liberada, Higgsfield incluído). Decisão dele em 2026-12-14: os banners **substituem** a abertura do túnel na home.

## Referência analisada (futuremed.com.br, 2026-12-14)

- Header em duas faixas: em cima, logo + telefone, WhatsApp, e-mail e redes; embaixo, uma barra com uma entrada por categoria (Monitores, Placas DR, IA, Raio X, Linha Veterinária, Densitometria, Ultrassom, Outras, Contato). Só algumas abrem lista curta (3 a 4 itens).
- Home: carrossel de banners (um produto por banner: nome grande, uma frase, "Clique e conheça") → grade de categorias com foto e botão → blocos de serviços (Sistemas, Locação, Manutenção) → faixa de marcas parceiras → newsletter → formulário de contato → rodapé escuro.
- O que **não** copiamos: banners e rodapé escuros (o site da Hexa é branco e laranja, sem fundo escuro, decisão de 2026-11-09), newsletter (não há lista nem envio), fonte Roboto.

## Objetivo

O visitante acha a especialidade dele em um clique, e a home mostra logo de cara o que a Hexamedical vende e faz, linha por linha.

Fora de escopo: páginas internas (só herdam o header novo), textos novos além dos banners, newsletter, logos oficiais de parceiros.

## Header (computador, ≥ 1100 px)

**Faixa de cima** (fundo `sand-50`, fio embaixo): logo à esquerda; à direita, telefone, WhatsApp e e-mail (os mesmos do rodapé), botão de busca (abre a busca local que o celular já usa) e o botão primário "Falar com especialista".

**Barra de especialidades** (fundo branco), nesta ordem:

| Entrada | Abre |
|---|---|
| Ressonância magnética ▾ | Linha Esaote (visão geral), Magnifico Open, S-scan Open, O-scan SMART, G-scan Open |
| Raio-X digital | link direto |
| Bombas injetoras | link direto |
| Densitometria | link direto |
| Inteligência artificial ▾ | HexAI (VUNO e SwiftMR), Careverse |
| Veterinária ▾ | Linha veterinária, i_Space 1.5T-VET, TurboTom 1S-VET, TurboTom 1S LITE VET |
| Serviços ▾ | Manutenção, Contratos, Instalação e desinstalação, Reparo e laboratório |
| A Hexamedical ▾ | Empresa, Materiais de apoio, Blog, Ouvidoria, Contato |

Listas curtas (no máximo 5), abrem no hover e no foco, fecham com Esc (comportamento de teclado atual mantido). O header é sólido em todas as páginas (sai o modo transparente da home, que existia por causa do túnel). Continua sumindo ao rolar para baixo e voltando ao subir.

**Entre 768 e 1099 px** as oito entradas não cabem: vale o header compacto do celular (logo, busca, WhatsApp, menu). A barra fixa WhatsApp/Ligar continua só no celular.

**Menu do celular** (tela cheia): as mesmas oito entradas, na mesma ordem, cada uma abrindo a sua lista.

Fonte única: `src/data/navigation.ts` alimenta a barra, o menu do celular e o rodapé.

## Home (todas as larguras)

1. **Carrossel de banners** no lugar do túnel. Seis slides:
   1. Ressonância magnética aberta Esaote: Magnifico Open → `/solucoes/ressonancia-magnetica`
   2. Radiografia digital: Mindray DigiEye 350 → `/solucoes/radiografia-digital`
   3. Bombas injetoras de contraste: Accutron MR → `/solucoes/bombas-injetoras`
   4. Inteligência artificial: sala de laudo com imagem real do SwiftMR → `/solucoes/hexai`
   5. Ressonância e tomografia veterinária: WDM i_Space 1.5T-VET → `/solucoes/veterinaria`
   6. Laboratório próprio de reparo: bobina de RM na bancada → `/servicos/reparo`

   As imagens são geradas no Higgsfield (Nano Banana Pro, 21:9, 2k): a IA cria a sala clara (branco, areia, um fio de luz laranja) e encaixa a **foto real** do equipamento como referência, mantendo-o idêntico. Título, frase e botão são HTML (SEO, leitura, tradução), à esquerda, sobre a área vazia da imagem. Textos só com fatos que já estão em `src/data`. Troca a cada 7 s, com pausar visível, setas, pontos e arraste no toque; com movimento reduzido não troca sozinho. No celular a imagem fica em cima (recorte que mantém o equipamento) e o texto embaixo.
2. **Números** da empresa (como hoje).
3. **Especialidades**: grade com uma cartela por entrada de produto do menu (RM, Raio-X, Injetoras, Densitometria, IA, Veterinária), foto real, nome e "Conheça".
4. **Serviços**: quatro blocos (Manutenção, Contratos, Instalação, Laboratório) com foto real e link.
5. **Marcas com que trabalhamos**: nomes em texto (Esaote, DRGEM, Mindray, Rayence, Medtron, VUNO, SwiftMR, WDM, Careverse) até chegarem os logos oficiais.
6. **Vídeos de clientes** e **contato/triagem** (como hoje).

Sai da home: o túnel (palco WebGL, rolagem suave Lenis, abertura presa) e a linha do tempo animada. Componentes que ficarem sem uso são removidos com seus testes.

## Restrições

- Paleta branco e laranja, sem fundo escuro (`light-theme.test`).
- Alvos ≥ 44 px, texto ≥ 13 px, `ink-3` só em texto grande, foco visível, teclado em tudo.
- Não inventar fatos, números, clientes nem parceiros: só o que já está em `src/data`.
- Imagens geradas: sem texto na imagem; o equipamento tem de bater com a foto real (conferência visual antes de entrar).
- Proveniência das imagens registrada em `public/media/home/SOURCES.md`.
- Produção só com autorização do Lucas; a branch atualiza só a prévia.

## Abordagens consideradas

- **Barra por especialidade (escolhida):** fiel à referência, cada lista curta, fácil de achar.
- Mega-menu único com colunas (especialidade, setor, serviço): mais compacto, mas repete o problema de "muita coisa num lugar só".
- Manter o túnel e pôr os banners abaixo: o Lucas preferiu substituir.

## Deixado ao construtor

Tempo e curva da troca de slides, tamanho exato da barra em 1100–1280 px, recorte das imagens no celular, ícones da faixa de cima (lucide).
