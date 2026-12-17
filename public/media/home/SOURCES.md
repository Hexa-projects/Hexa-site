# Proveniência da mídia da home

Gerada por `scripts/build-home-media.sh` em 2026-11-02. Os arquivos de origem foram baixados do site oficial `hexamedical.com.br` e ficam em `media-src/oficial/`, fora do Git.

| Arquivo | Origem | Tratamento |
|---|---|---|
| `tunel-1920.mp4`, `tunel-1920.webm`, `tunel-1280.mp4`, `tunel-1280.webm`, `tunel-poster*.webp` | `wp-content/uploads/2026/05/10213-web.mp4`: vídeo de fabricante do Esaote Magnifico Open, usado no hero do site oficial (1920 × 1080, 2,1 Mbps) | Só trechos sem texto queimado (7,8–9,95 s e 16,8–19,6 s), com fusão de 0,4 s e sem áudio; 1920 × 1080 no desktop e 1280 × 720 abaixo de 1024 px, sempre 16:9 |
| `ceo-1280.mp4` | `wp-content/uploads/2026/04/V3-1920-x-1080-Horizontal-1.mp4`: entrevista do CEO publicada no site oficial | 1280×720; as legendas são as do original |
| `ceo-poster.webp` | `wp-content/uploads/2026/04/capa-video-fabio-1.png`: capa oficial do vídeo | WebP |
| `depoimentos-540x960.mp4`, `depoimentos-poster.webp` | `wp-content/uploads/2026/04/Hexamedical-Video-site-2.mp4`: depoimentos publicados no site oficial | Recorte da coluna vertical central; as legendas são as do original |
| `public/og/hexamedical-1200x630.jpg` (imagem de compartilhamento do `index.html`: `og:image` e `twitter:image`) | `tunel-poster-1920.webp` desta pasta, quadro do vídeo de fabricante do Magnifico Open | Redução para 1200 × 675 e recorte central de 1200 × 630 (Pillow), JPEG qualidade 84; mesma pendência de direito de uso do vídeo da Esaote |
| `etapa-escolha.webp` | `public/assets/hexa/Foto-Solucao-ideal-com-baixo-risco.png` (acervo do site oficial) | WebP |
| `etapa-projeto.webp` | `wp-content/uploads/2026/04/estrutura-1.png` | WebP |
| `etapa-instalacao.webp` | `public/assets/hexa/Desinstalacao-e-Instalacao.webp` (acervo do site oficial) | WebP |
| `etapa-operacao.webp`, `showroom/hexai.webp` | `wp-content/uploads/2026/04/varredura-hexai.png` | Recorte de 400×400 só do painel "Varredura acelerada + SwiftMR" |
| `showroom/magnifico-open.webp` | `public/assets/hexa/magnifico-open.jpg` (acervo do site oficial) | Fundo branco, recorte da sobra, até 960 px |
| `showroom/s-scan-open.webp`, `o-scan-smart.webp`, `g-scan-open.webp` | `public/assets/esaote/*.webp` (fotos oficiais Esaote, ver `public/assets/esaote/SOURCES.md`) | Fundo branco, recorte da sobra, até 960 px |
| `showroom/vet-mr-grande.webp` | `public/assets/hexa/Esaote-Grande-VET-MR.png` (acervo do site oficial) | Foto de cena, até 960 px, sem recorte |
| `showroom/ispace-1-5t-vet.webp`, `turbotom-1s-vet.webp`, `turbotom-1s-lite-vet.webp` | `public/assets/wdm/*-hero*.webp` (renderizações oficiais WDM) | Fundo branco, recorte da sobra, até 960 px |
| `showroom/accutron-mr.webp`, `digieye-350.webp` | `public/assets/esaote/bombas-accutron-mr.png`, `mindray-digieye-350.png` (acervo do site oficial) | Transparência achatada em branco, recorte da sobra |
| `etapa-manutencao.webp` | `wp-content/uploads/2026/04/Imagem-manutencao.png` | WebP |
| `etapa-laboratorio.webp` | Desde 2026-12-17: cena criada com IA (Higgsfield, Nano Banana, 2k, 3:2) a pedido do Lucas, que achou antiga a foto anterior: placa verde moderna com componentes SMD, ferro de solda, microscópio e manta antiestática, sem texto. Antes: `public/assets/hexa/Reparo-de-Pecas-e-Eletronicas-foto.webp` (acervo do site oficial) | Recorte 3:2, 1280 × 853, WebP |

**Decisões pendentes do Lucas antes de publicar:** confirmar o direito de uso do vídeo de fabricante da Esaote fora do site atual, e confirmar se as fotos de manutenção e laboratório são próprias ou de banco de imagens. Fora da home, a foto de `/servicos/contratos` (`public/assets/hexa/Contrato-de-manutencoes-foto-1024x683.webp`, acervo do site oficial) parece de banco de imagens: confirmar a licença.

## Banners da home (`banners/`), 2026-12-14

Cenas geradas com IA (Higgsfield, modelo Nano Banana 2, 2k, 21:9). Em cada uma, a foto oficial do equipamento entrou como referência de imagem e o prompt descreveu só a sala: paredes claras, piso de madeira clara e um fio de luz laranja, sem texto. No site, cada banner leva a legenda "Cena ilustrativa criada com IA".

| Arquivo | Equipamento de referência | Tratamento |
|---|---|---|
| `rm-*.webp` | `public/assets/hexa/magnifico-open.jpg` | Recorte 21:9 em 2400 e 1200 px; `-m` é o recorte 4:3 do lado do equipamento, 960 × 720 |
| `raiox-*.webp` | `public/assets/esaote/mindray-digieye-350.png` | Idem |
| `injetora-*.webp` | `public/assets/esaote/bombas-accutron-mr.png` (a ressonância ao fundo é genérica, criada pela IA) | Idem |
| `careverse-*.webp` | A cena da sala de laudo do antigo banner `hexai-*` (gerada com IA a partir de `media/home/showroom/hexai.webp`). Em 2026-12-16 as telas dos monitores foram trocadas pelas capturas oficiais do Careverse `../careverse/coronary-cta.webp` (tela principal) e `../careverse/plaque.webp` (monitor cortado à direita); mesma ressalva de direitos de `../careverse/SOURCES.md` | Idem, com as telas coladas nas mesmas áreas dos monitores |
| `vet-*.webp` | `public/assets/wdm/` (renderização oficial do i_Space 1.5T-VET) | Idem |
| `lab-*.webp` | Bobina de ressonância do acervo do laboratório | Idem |

O letreiro pequeno "Magnifico Open" no equipamento do banner de RM sai levemente distorcido pela IA; no tamanho exibido ele não se lê.

## Logos das marcas parceiras (`marcas/`, 2026-12-14)

Arquivos oficiais tirados dos sites de cada fabricante. Nenhum foi redesenhado nem teve as cores trocadas. Os PNG foram aparados nas margens transparentes e convertidos para WebP com no máximo 640 px de largura.

| Arquivo | Origem |
|---|---|
| `esaote.svg` | esaote.com, logo do cabeçalho sem assinatura (`logo-no-payoff.svg`) |
| `drgem.webp` | drgemhealthcare.com, `DRGEM_Logo_RGB.png` (o site não tem versão sem "Your Best Healthcare") |
| `rayence.webp` | vatechnetworks.com/rayence (para onde rayence.com redireciona), `CI_rayence_primary_PNG` |
| `mindray.webp` | mindray.com, `logo.png` vermelho (o cabeçalho usa a versão branca) |
| `medtron.webp` | medtron.com, `MEDTRON_logo_4c.png` |
| `osteosys.webp` | osteosys.com, `logo.png` do cabeçalho (só existe em 176 × 28 px) |
| `vuno.svg` | vuno.co, SVG do cabeçalho; `currentColor` trocado pela cor calculada do cabeçalho (#0E1725) |
| `jlk.svg` | jlkgroup.com, `jlkLogo.svg` do cabeçalho |
| `radiobotics.webp` | radiobotics.com, `Radiobotics-logo-Horizontal-Light-background.png` |
| `swiftmr.svg` | airsmed.com, `logo-airs.svg` (logo da AIRS Medical; o do SwiftMR tem texto branco e só funciona sobre fundo escuro) |
| `lg.svg` | Wikimedia Commons, `File:LG_logo_(2014).svg`, derivado do SVG de lg.com; acrescentado `viewBox` para escalar |
| `wdm.svg` | wandong.com.cn, `logo_btn.svg` vermelho |
| `careverse.webp` | logo do próprio Careverse (`careverse-site/assets/careverse.png`) |

A lista junta as marcas que a Hexamedical já citava com parceiras comuns do grupo (LG, JLK, OsteoSys, Radiobotics), por indicação do Lucas em 2026-12-14. Marcas próprias de outras empresas do grupo ficaram de fora.

## Equipamentos recortados para o topo das páginas (`showroom/*-recorte.webp`, `assets/hexa/magnifico-vet-2-recorte.webp`, 2026-12-15)

Versões com fundo transparente das mesmas fotos oficiais de produto (nenhum pixel do equipamento foi redesenhado). O fundo branco ligado às bordas da foto virou transparente, com a borda suavizada; nos casos com sombra ou reflexo no piso (i_Space 1.5T-VET, TurboTom 1S-VET e O-scan SMART), a faixa do piso usou também a máscara do modelo ISNet (`isnet-general-use`, do projeto rembg) e o reflexo abaixo da base do TurboTom 1S-VET foi cortado. Pedido do Lucas em 2026-12-15: "deixar só o contorno do equipamento".

## Páginas internas (2026-12-16)

| Arquivo | Origem | Tratamento |
|---|---|---|
| `showroom/hexai-comparativo.webp` | `wp-content/uploads/2026/04/varredura-hexai.png` | Só os painéis "Varredura acelerada" e "Varredura acelerada + SwiftMR", sem os tempos de exame, lado a lado em fundo preto, 1049 × 580 |
| `showroom/digieye-350-recorte.webp` | `public/assets/esaote/mindray-digieye-350.png` (acervo do site oficial) | Recorte da transparência, 960 px |
| `../densitometria/primus-sala.webp`, `primus-console.webp` | Fotos do OsteoSys PRIMUS instalado num cliente (pasta de marketing `densitometria-marcos`), sem nada que identifique o cliente ou o local | Recorte da sala sem a cadeira em primeiro plano; WebP |
| `../servicos/magnifico-equipe.webp` | `public/assets/hexa/Hexamedical-imagens-site-1-1.png` (acervo do site oficial) | Recorte 4:3, 1000 × 750 |

## HexAI (2026-12-16)

Imagens das páginas do SwiftMR, JLK, Radiobotics e VUNO, em `../hexai/`. Origem: folhetos de 2026-12-11 (PDF), com as capturas de tela do software extraídas das páginas e convertidas para WebP (largura máxima de 1400 px). Nenhuma imagem traz marca de terceiros.

| Arquivo | O que é |
|---|---|
| `jlk-mamografia-normal.webp`, `jlk-mamografia-suspeito-baixo.webp`, `jlk-mamografia-suspeito-alto.webp` | Capturas do JLK JBD-01K (incidências CC e MLO) nos três cenários ilustrativos: sem lesão, baixa e alta probabilidade |
| `radiobotics-relatorio-resumo.webp` | Captura do relatório visual ("Summary Report") do RBfracture, com três radiografias de joelho |
| `radiobotics-quadril.webp` | Radiografia de quadril com a fratura marcada pelo RBfracture |
| `vuno-interface.webp`, `vuno-pacs.webp` | Capturas do VUNO Med-Chest X-Ray (folheto de 2026-12-11): a interface com um nódulo marcado e o resultado aberto no PACS. A imagem de outro fabricante que o folheto traz ficou de fora |

O hero do SwiftMR reaproveita `showroom/hexai-comparativo.webp` (ver acima) e o card do Careverse na HexAI usa `../careverse/coronary-cta.webp`.

## Hexamedical Vet (2026-12-16)

Imagens do site Hexamedical Vet, em `../vet/`. Origem: folhetos Hexamedical de 2026-12-11 (PDF dos modelos Magnifico Vet, O-scan Vet e Vet-MR Grande Elite), com as fotos extraídas das páginas e convertidas para WebP (largura máxima de 1400 px). As fotos de cena (animais e profissional na sala) vêm dos folhetos: confirmar o direito de uso antes de publicar fora do site.

| Arquivo | O que é |
|---|---|
| `magnifico-vet-main.webp`, `magnifico-vet-uso.webp` | Magnifico Vet isolado; profissional posicionando o animal na mesa |
| `oscan-vet-main.webp`, `oscan-vet-mesa.webp`, `oscan-vet-cavalo.webp` | O-scan Vet isolado, com a mesa opcional, e o cavalo como paciente |
| `grande-elite-main.webp`, `grande-elite-mesa.webp`, `grande-elite-cao.webp` | Vet-MR Grande Elite de frente, com a mesa estendida, e com o cão ao lado |

Não usadas: as fotos `magnifico-vet-uso-cao` e `oscan-vet-gato` foram descartadas; a `oscan-vet-uso` não entrou por decisão de escolha de imagens.
