# Proveniência da mídia do Careverse

Tudo copiado sem tratamento da landing estática `careverse-site/assets/` (publicada em `/lp/careverse`): os três
primeiros arquivos em 2026-11-08 (commit `4e5b789`), o restante em 2026-12-16 (commit `fb216b3`), quando
`/solucoes/careverse` passou a reproduzir a landing inteira dentro do site. Lá, as telas aparecem como "imagem do
software" e "Material Careverse", do material oficial Shukun/Careverse. **Direitos e revisão regulatória pendentes**:
o material do Careverse aguarda a revisão jurídica e regulatória (registro na Anvisa) antes de ser tratado como liberado.

| Arquivo | Origem | Uso em /solucoes/careverse |
|---|---|---|
| `heart-1536.webp` | `careverse-site/assets/heart-1536.webp` (1536 × 1024), ilustração conceitual do hero da landing. A origem anterior (pasta oficial ou ilustração encomendada) não está documentada no `careverse-site`: confirmar | abertura |
| `heart-768.webp` | `careverse-site/assets/heart-768.webp`, a mesma ilustração em 768 px (srcset) | abertura, telas estreitas |
| `coronarydoc.webp` | `careverse-site/assets/coronarydoc.webp` (1526 × 655), tela do CoronaryDoc, material oficial Shukun/Careverse | soluções (Anatomia) e evidências |
| `plaque.webp` | `careverse-site/assets/plaque.webp` (1030 × 705), tela de análise de placa, material oficial Shukun/Careverse | soluções (Análise de Placa) e evidências |
| `ct-ffr.webp` | `careverse-site/assets/ct-ffr.webp` (1532 × 712), tela de avaliação funcional, material oficial Shukun/Careverse | soluções (Função Cardíaca) e evidências |
| `coronary-cta.webp` | `careverse-site/assets/coronary-cta.webp` (640 × 360), tela Coronary CTA, material oficial Shukun/Careverse | evidências |
| `coronary-tree.png` | `careverse-site/assets/coronary-tree.png` (748 × 650), árvore coronariana em 3D, material oficial Shukun/Careverse | evidências |
| `hexa-folder.png` | `careverse-site/assets/hexa-folder.png` (268 × 80), logo da Hexamedical usado na landing | parceria |
| `careverse.png` | `careverse-site/assets/careverse.png` (1344 × 330), logo da Careverse | parceria |
| `careverse-coracao-digital.pdf` | `careverse-site/assets/careverse-coracao-digital.pdf`, o folder do Coração Digital | evidências, "Baixar folder (PDF)" |
| `manrope.woff2` | `careverse-site/assets/manrope.woff2`, fonte de texto da landing (declarada como "CV Manrope") | toda a página, só dentro de `.cv-landing` |
| `mono.woff2` | `careverse-site/assets/mono.woff2`, fonte mono da landing (declarada como "CV Mono") | rótulos, só dentro de `.cv-landing` |

As cores e as fontes do Careverse ficam só dentro de `.cv-landing` (`src/styles/careverse-landing.css`); o cabeçalho e
o rodapé seguem o sistema da Hexamedical (DESIGN.md).
