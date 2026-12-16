# Auditoria 2026-12-16: margens, menu, páginas e Careverse dentro do site

Pedido do Lucas (2026-12-16), depois da auditoria Impeccable do site no ar. Aprovado o caminho "landing dentro do site".

## Intenção
O site no ar deixa o texto a 46 px da borda em 1440 px; a Futuremed deixa cerca de 100 px. Algumas páginas estão rasas
(Densitometria com um parágrafo e topo vazio) e o Careverse tem duas caras (página do site e landing em /lp/careverse).
Objetivo: margens confortáveis e simétricas, menu coerente, páginas completas e o Careverse unificado no visual da landing.

## O que muda
1. **Margens:** `--gutter` passa a crescer até ~96 px em 1440 e o conteúdo fica centralizado com largura máxima (~1600 px),
   com header, páginas e rodapé alinhados nas mesmas bordas. Celular mantém a margem atual.
2. **Menu:** sai "Materiais de apoio" (menu e rodapé); `/materiais` redireciona para `/contato`. Descrição do Careverse no
   menu vira "Análise coronariana".
3. **Densitometria:** página do OsteoSys Primus com foto real, o que mede, ficha do fabricante e perguntas frequentes.
   Composição corporal fica fora até o CEO confirmar.
4. **Serviços:** números sem encostar na lista; fotos de banco trocadas por fotos reais do acervo.
5. **HexAI, Raio-X e Bombas:** imagem do topo sem cartela branca quando for recorte, grades sem card órfão nem buraco,
   imagem no topo onde falta.
6. **Careverse:** `/solucoes/careverse` passa a ter o visual, os textos e o formulário da landing (`careverse-site`),
   dentro do header e do rodapé do site. O formulário envia para `/lp/careverse/api/lead` (mesmo destino de hoje, aceito
   só no domínio oficial). `/lp/careverse` continua no ar como está.

## Fora do escopo
Produção (só prévia até o Lucas autorizar), novos fatos sem fonte, mudança na landing original.

## Abordagens consideradas
- Landing dentro do site (escolhida): unifica o visual, custo maior (portar ~88 KB).
- Menu abre `/lp/careverse`: rápido, mas a landing segue sem o header do site.
