# Mobile do site novo: direção A + C

Data: 2026-12-11. Maquete aprovada como referência: artefato "Hexamedical no celular: A + C" (abas Início, Equipamento, Menu e busca).

## Por quê

O Lucas olhou a prévia no iPhone e achou o mobile "horroroso". O site hoje é o layout de computador empilhado. O CSS inteiro tem só 18 regras para tela pequena. A home tem 15 telas de altura e a página do Magnifico tem 16. A animação de rolagem deixa buracos vazios (por exemplo, depois do card do HexAI). Os títulos estão grandes demais e as listas têm letra miúda. O bloco de contato de 3 cards grandes se repete no fim de toda página. O logo aparece sobre uma caixa cinza.

Quem chega pelo celular quer duas coisas: falar com alguém ou achar um equipamento. O mobile novo deixa as duas a um toque.

## Escolha

Entre três direções (A Aplicativo, B Revista, C Catálogo), o Lucas escolheu **A mesclado com C**.

- **Da direção A:**
  - barra fixa embaixo com WhatsApp e Ligar;
  - os três atalhos (comprar, manter, reparar) logo depois da abertura;
  - etapas em abas;
  - vídeos em carrossel de arrastar;
  - rodapé em sanfona.
- **Da direção C:**
  - busca (no cabeçalho, na home e no menu);
  - faixa de números;
  - catálogo em lista com segmento Equipamentos e Serviços e filtros por categoria;
  - modelos relacionados e canais de contato em lista.

## Metas

- Mobile é tudo abaixo de 768 px de largura. Tablet e computador continuam como estão.
- Home com cerca de 6 telas de altura em 390 px (hoje são 15).
- Toda página interna usa o mesmo kit mobile. Ajustar os componentes do kit (`PageHero`, `PageSection`, `CardGrid`, `SpecTable`, `CompareTable`, `FactStrip`, `PointList`, `Faq`, `PageContact`, `ChannelList`, `PageVideo`) muda todas as páginas de uma vez.
- Nenhuma página com rolagem lateral.
- Alvos de toque de pelo menos 44 px e texto de corpo de pelo menos 16 px; nada abaixo de 13 px.

## Fora do escopo e o que não pode acontecer

- **Fora do escopo:**
  - conteúdo, números ou afirmações novas;
  - mudança no layout de computador;
  - páginas novas.
- **Não pode acontecer:**
  - fundos escuros (o Lucas não quer);
  - barra fixa cobrindo conteúdo;
  - busca que mande dados para fora do site;
  - quebra do encaminhamento do Careverse (`/lp/careverse/`) ou das rotas e redirecionamentos atuais.

## Como fica

**Cabeçalho mobile.**
- Logo à esquerda, em fundo branco, sem a caixa cinza.
- Três botões redondos de 44 px: buscar, WhatsApp (laranja) e menu.

**Menu.**
- Abre em tela cheia, com o campo de busca no topo.
- Grupos Soluções, Serviços e Empresa em listas de linhas, com WhatsApp e Ligar no fim.

**Busca.**
- Roda só no navegador.
- Procura nos dados que o site já tem: navegação, equipamentos do showroom, soluções e serviços.
- Ignora acentos e maiúsculas e mostra os resultados agrupados.
- Sem resultado, mostra uma mensagem com o WhatsApp.

**Barra fixa inferior** (todas as páginas, só no mobile).
- WhatsApp (laranja) e Ligar (+55 11 97314-0914, o número do rodapé).
- Respeita a área segura do iPhone e reserva o próprio espaço, para não cobrir o fim da página.

**Home, na ordem:**
1. Foto do túnel com cantos inferiores arredondados, título de 34 px, texto curto, botão "Falar com especialista" e campo de busca.
2. Faixa de números: +16 anos, 5 unidades, 3 salas.
3. "Do que você precisa?": três linhas com foto, que levam ao WhatsApp com a mensagem pronta do caminho.
4. Catálogo:
   - segmento Equipamentos e Serviços;
   - filtros em chips com rolagem lateral;
   - lista com até 5 linhas;
   - link "Ver todos".
5. "Da compra ao reparo": as 6 etapas em abas, com um card por etapa.
6. Vídeos (CEO e depoimentos) em carrossel de arrastar.
7. Rodapé em sanfona e barra fixa.

**Página interna** (modelo: equipamento):
- Link de voltar no lugar da trilha de navegação.
- Foto em cartão claro, nome, uma linha de texto, três dados em cartões e o botão de WhatsApp na primeira tela.
- Abas fixas abaixo do cabeçalho, que levam a cada seção da página e marcam a seção visível.
- **Pontos:** lista com marcador laranja.
- **Cobertura em porcentagem:** barras. Valor sem número fica só em texto, sem barra inventada.
- **Ficha técnica:** lista de rótulo e valor com as 6 primeiras linhas; o resto fica em "Ver as N linhas da ficha". A fonte continua visível.
- **Dúvidas:** sanfona.
- **Modelos relacionados e contato:** listas de linhas no estilo do catálogo, no lugar dos 3 cards grandes.
- **Comparativos largos** (`CompareTable`): viram um cartão por modelo, sem rolagem lateral.

**Movimento no mobile.**
- Desligar as cenas presas à rolagem (pin e scrub), que deixam os buracos.
- Ficam só revelações curtas.
- O vídeo do túnel continua como pôster, com o play opcional que existe hoje.

## Decisões minhas (o Lucas pode corrigir)

- **Corte de largura:** 768 px.
- **"Ligar"** usa o número que o rodapé já mostra.
- **Busca:** fica no cliente, sem biblioteca nova.
- **Ficha técnica:** mostra 6 linhas antes de recolher.
- **Catálogo da home:** mostra 5 linhas antes de "Ver todos".

## Para quem constrói

- A ordem das tarefas, a divisão de arquivos e os testes ficam no plano.
- Cada mudança tem teste quando há comportamento: busca, abas, barra fixa, menu e segmento. A conferência visual é por captura em 390 px.
