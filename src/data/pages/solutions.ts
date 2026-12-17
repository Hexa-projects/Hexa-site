import { homeMedia, type MediaImage } from "@/data/homeMedia";
import { triage, whatsappHref, type CompanyFact, type TriagePath } from "@/data/home";
import type { PageCard } from "@/components/page/CardGrid";
import { mobileUnitImage } from "@/data/pages/mobileUnit";
import { currentHostname, vetEntryHref } from "@/lib/site";

/**
 * Conteúdo das páginas de Soluções (hub, linha de RM e produtos de RM).
 * Fontes, nesta ordem: dados da Esaote (páginas de produto em esaote.com, descrição de produto e brochura do Magnifico Open);
 * base comercial do segundo cérebro (notas O-Scan, S-Scan, Magnifico Open, Comparativo de RM Esaote,
 * Regra de escolha de RM humana, Densitometria); texto do site atual.
 * Hélio: só Magnifico Open e S-scan Open têm "não usa hélio" confirmado. O O-scan humano e o G-scan não falam de hélio.
 * Área do S-scan Open: "a partir de 20 m²", número oficial da Esaote (página de produto do S-scan Open), acima do "até 20 m²" da base comercial.
 * Magnifico Open: "cerca de 20 m²" e "até 3 kW", da descrição de produto (p5) e da brochura (p10) da Esaote (ver src/data/pages/magnifico.ts).
 *
 * Demais linhas (injetoras, radiografia, densitometria, HexAI, veterinária) e modelos WDM: notas Injetoras Medtron Accutron,
 * Raio-X Digital DRGEM, Placas DR, Densitometria, IA VUNO HexAI e Linha Veterinária; src/data/wdm.ts (folders da WDM);
 * texto do site atual (/bombas-injetoras/, /mindray/, /hexai/, /area-veterinaria-hexamedical/).
 * Na veterinária, hélio só aparece no O-scan Vet, o único modelo veterinário cuja nota confirma "sem líquidos criogênicos/hélio".
 *
 * Páginas de produto Esaote usadas como fonte dos modelos de RM humana:
 * - S-scan Open: https://www.esaote.com/en-US/magnetic-resonance/magnetic-resonance-system/s-scan-open/
 * - O-scan SMART: https://www.esaote.com/en-US/magnetic-resonance/magnetic-resonance-system/o-scan-smart/
 * - G-scan Open: https://www.esaote.com/en-US/magnetic-resonance/magnetic-resonance-system/g-scan-open/
 */

const RM_ROUTE = "/solucoes/ressonancia-magnetica";

const shot = (id: string, width: number, height: number, alt: string): MediaImage => ({
  src: `/media/home/showroom/${id}.webp`,
  width,
  height,
  alt,
});

export const cutouts = {
  magnifico: shot("magnifico-open", 600, 493, "Ressonância magnética Esaote Magnifico Open"),
  sScan: shot("s-scan-open", 960, 675, "Ressonância magnética Esaote S-scan Open"),
  oScan: shot("o-scan-smart", 880, 932, "Ressonância magnética Esaote O-scan SMART"),
  gScan: shot("g-scan-open", 960, 748, "Ressonância magnética Esaote G-scan Open"),
  // Alt genérico: o site atual pede para corrigir fotos da linha, e o modelo exato da foto não está confirmado.
  accutron: shot("accutron-mr", 202, 561, "Bomba injetora de contraste da linha Accutron"),
  digieye: shot("digieye-350", 960, 684, "Sistema de radiografia digital Mindray DigiEye 350"),
  vet: shot("vet-mr-grande", 960, 641, "Ressonância veterinária Esaote Vet-MR Grande com um tigre posicionado"),
  hexai: shot("hexai", 400, 400, "Corte axial de coluna lombar em ressonância magnética, adquirido com varredura acelerada e SwiftMR"),
  ispace: shot("ispace-1-5t-vet", 960, 842, "Ressonância veterinária WDM i_Space 1.5T-VET"),
  turbotom: shot("turbotom-1s-vet", 960, 461, "Tomógrafo veterinário WDM TurboTom 1S-VET"),
  turbotomLite: shot("turbotom-1s-lite-vet", 960, 635, "Tomógrafo veterinário WDM TurboTom 1S LITE VET"),
};

/** Versões recortadas (fundo transparente) das fotos de produto, para o topo das páginas. Origem em public/media/home/SOURCES.md. */
const recorte = (image: MediaImage, width: number, height: number): MediaImage => ({
  ...image,
  src: image.src.replace(/\.webp$/, "-recorte.webp"),
  width,
  height,
  cutout: true,
});

export const heroCutouts = {
  magnifico: recorte(cutouts.magnifico, 600, 461),
  sScan: recorte(cutouts.sScan, 958, 617),
  oScan: recorte(cutouts.oScan, 827, 859),
  gScan: recorte(cutouts.gScan, 933, 709),
  accutron: recorte(cutouts.accutron, 177, 536),
  ispace: recorte(cutouts.ispace, 900, 720),
  turbotom: recorte(cutouts.turbotom, 844, 403),
  turbotomLite: recorte(cutouts.turbotomLite, 903, 580),
  digieye: recorte(cutouts.digieye, 960, 612),
};

/** Caminhos de contato: o primeiro abre a conversa com a mensagem da página; manutenção e reparo seguem os da home. */
export function contactPaths(first: { title: string; whatsappText: string; href?: string; linkLabel?: string; body?: string }): TriagePath[] {
  const [buy, ...rest] = triage;
  return [{ ...buy, title: first.title, body: first.body ?? buy.body, whatsappText: first.whatsappText, href: first.href ?? buy.href, linkLabel: first.linkLabel ?? buy.linkLabel }, ...rest];
}

/* ---------- Hub ---------- */

export const hub = {
  title: "Soluções",
  description:
    "Ressonância magnética aberta Esaote, bombas injetoras, radiografia digital, densitometria, inteligência artificial e linha veterinária, com projeto da sala, instalação e manutenção pela Hexamedical.",
  heroTitle: "Equipamentos e software para diagnóstico por imagem",
  heroLead:
    "A linha principal é a ressonância aberta Esaote. Ao lado dela trabalhamos com injetoras de contraste, radiografia digital, densitometria, inteligência artificial e uma linha veterinária. Cada linha tem uma página com os modelos e os dados do fabricante.",
  whatsappText: "Olá! Quero conhecer as soluções da Hexamedical para a minha clínica.",
  equipment: [
    {
      title: "Ressonância magnética",
      meta: "Esaote",
      body: "Quatro sistemas abertos, das extremidades ao corpo inteiro, com comparativo de campo, área de instalação e consumo.",
      href: RM_ROUTE,
      image: cutouts.magnifico,
    },
    {
      title: "Bombas injetoras",
      meta: "Medtron · Accutron",
      body: "Injetoras de contraste para ressonância magnética, tomografia e hemodinâmica.",
      href: "/solucoes/bombas-injetoras",
      image: cutouts.accutron,
    },
    {
      title: "Radiografia digital",
      meta: "DRGEM e Mindray",
      body: "Sistemas fixos e móveis e detectores digitais sem fio.",
      href: "/solucoes/radiografia-digital",
      image: cutouts.digieye,
    },
    {
      title: "Unidade móvel (Carreta da Saúde)",
      meta: "Ressonância magnética móvel",
      body: "O exame vai até a cidade: a Magnifico Open, da Esaote, a bordo de uma unidade móvel que a Hexamedical monta e vende.",
      href: "/solucoes/unidade-movel",
      image: { ...mobileUnitImage, src: "/media/carreta/carreta-da-saude-1280.webp", width: 1280, height: 720 },
      fill: true,
    },
    {
      title: "Veterinária",
      meta: "Esaote e WDM",
      body: "Ressonância e tomografia para clínicas, hospitais e universidades veterinárias.",
      href: vetEntryHref(currentHostname()),
      image: cutouts.vet,
      fill: true,
    },
  ] satisfies PageCard[],
  more: [
    {
      title: "Densitometria",
      meta: "DXA",
      body: "Sistemas DXA que medem a densidade mineral óssea, usados no diagnóstico de osteoporose.",
      href: "/solucoes/densitometria",
    },
    {
      title: "HexAI",
      meta: "Inteligência artificial · VUNO e SwiftMR",
      body: "Módulos VUNO de apoio à análise de cérebro, tórax e idade óssea, e o SwiftMR, que acelera a aquisição dos exames de ressonância magnética.",
      href: "/solucoes/hexai",
    },
    {
      title: "Careverse",
      meta: "Inteligência artificial cardiovascular e neurológica",
      body: "Plataforma de inteligência artificial para exames cardiovasculares e neurológicos.",
      href: "/solucoes/careverse",
    },
  ] satisfies PageCard[],
  /** Da home (src/data/home.ts, etapas da vida do equipamento). */
  services: [
    "Indicação do sistema a partir dos exames que você quer fazer, do volume esperado e do espaço disponível",
    "Projeto da sala antes da compra: área, rede elétrica e requisitos de instalação de cada sistema",
    "Desinstalação, transporte e instalação, também quando a clínica muda de endereço",
    "Treinamento da equipe da clínica para a rotina de exames",
    "Manutenção preventiva e corretiva em todo o país, avulsa ou por contrato, com ou sem peças",
    "Laboratório próprio para reparo de bobinas de ressonância, placas eletrônicas e fontes",
  ],
};

/* ---------- Linha de RM ---------- */

/** Cards dos quatro equipamentos da linha, usados na escolha e nos relacionados das páginas de produto. Sem hélio aqui: aparecem na página do O-scan. */
export const rmCards: Record<string, PageCard> = {
  "o-scan-smart": {
    title: "O-scan SMART",
    meta: "a partir de 9 m² · menos de 1 kW",
    body: "Ressonância dedicada a joelho, mão, punho, pé e tornozelo.",
    href: "/solucoes/o-scan-smart",
    image: cutouts.oScan,
  },
  "s-scan-open": {
    title: "S-scan Open",
    meta: "a partir de 20 m² · 2 kW em aquisição",
    body: "Ressonância musculoesquelética, das extremidades à coluna.",
    href: "/solucoes/s-scan-open",
    image: cutouts.sScan,
  },
  "magnifico-open": {
    title: "Magnifico Open",
    meta: "cerca de 20 m² · até 3 kW",
    body: "Ressonância aberta de corpo inteiro, com campo de 0,4 T.",
    href: "/solucoes/magnifico-open",
    image: cutouts.magnifico,
  },
  "g-scan": {
    title: "G-scan Open",
    meta: "a partir de 23 m² · menos de 3 kW",
    body: "Ressonância inclinável, para exames de coluna e articulações com e sem carga.",
    href: "/solucoes/g-scan",
    image: cutouts.gScan,
  },
};

export type CompareTableData = {
  caption: string;
  source: string;
  columns: { label: string; href?: string }[];
  rows: { label: string; values: string[] }[];
};

export const rmLine = {
  title: "Ressonância magnética Esaote",
  description:
    "Compare O-scan SMART, S-scan Open, Magnifico Open e G-scan Open: indicação, campo magnético, área de instalação e consumo, com dados da Esaote.",
  heroTitle: "Ressonância magnética aberta Esaote",
  heroLead:
    "Quatro sistemas abertos, das extremidades ao corpo inteiro. Compare indicação, campo, área de instalação e consumo e veja qual deles atende os exames que a sua clínica quer fazer.",
  hero: heroCutouts.magnifico,
  whatsappText: "Olá! Quero ajuda para escolher uma ressonância magnética Esaote.",
  question: "Extremidades e ortopedia, musculoesquelético amplo com coluna, ou RM aberta de corpo inteiro?",
  /** Regra de escolha da base comercial, mais o G-scan para exame com carga (página de produto do G-scan Open, Esaote). */
  choice: [
    {
      ...rmCards["o-scan-smart"],
      meta: "Extremidades e ortopedia",
      body: "Joelho, mão, punho, pé e tornozelo em um sistema dedicado, instalado a partir de 9 m².",
    },
    {
      ...rmCards["s-scan-open"],
      meta: "Musculoesquelético amplo, com coluna",
      body: "Ombro, quadril, coluna e ATM, além das extremidades. Não usa hélio.",
    },
    {
      ...rmCards["magnifico-open"],
      meta: "RM aberta de corpo inteiro",
      body: "Musculoesquelético, coluna, neuro e parte dos exames de abdome e pelve, com campo de 0,4 T. Não usa hélio.",
    },
    {
      ...rmCards["g-scan"],
      meta: "Coluna e articulações com carga",
      body: "Sistema inclinável que examina o paciente deitado ou com carga, quando a postura pode influenciar os sintomas.",
    },
  ] satisfies PageCard[],
  compare: {
    caption: "Comparativo da linha de ressonância magnética Esaote",
    source: "Dados da Esaote e da base comercial da Hexamedical",
    columns: [
      { label: "O-scan SMART", href: "/solucoes/o-scan-smart" },
      { label: "S-scan Open", href: "/solucoes/s-scan-open" },
      { label: "Magnifico Open", href: "/solucoes/magnifico-open" },
      { label: "G-scan Open", href: "/solucoes/g-scan" },
    ],
    rows: [
      {
        label: "Indicado para",
        values: [
          "Extremidades e ortopedia",
          "Musculoesquelético amplo, articulações maiores e coluna",
          "RM aberta de corpo inteiro",
          "Coluna e articulações, deitado ou com carga",
        ],
      },
      { label: "Campo magnético", values: ["0,31 T", "0,25 T", "0,4 T", "informado na proposta técnica"] },
      { label: "Área de instalação", values: ["a partir de 9 m²", "a partir de 20 m²", "cerca de 20 m²", "a partir de 23 m²"] },
      { label: "Consumo de energia", values: ["menos de 1 kW", "2 kW em aquisição", "até 3 kW", "menos de 3 kW"] },
    ],
  } satisfies CompareTableData,
  /** Da home (src/data/home.ts): o que a Hexamedical faz em torno da ressonância. */
  services: hub.services,
  faq: [
    {
      q: "Qual ressonância precisa de menos espaço?",
      a: "O O-scan SMART, instalado a partir de 9 m². O Magnifico Open pede cerca de 20 m², o S-scan Open, a partir de 20 m² e o G-scan Open, a partir de 23 m². Obra, blindagem, carga de piso e layout final são confirmados no projeto da sala.",
    },
    {
      q: "Quais modelos não usam hélio?",
      a: "O Magnifico Open, de ímã permanente, e o S-scan Open não usam hélio.",
    },
    {
      q: "Dá para examinar o paciente em pé?",
      a: "Sim, no G-scan Open. O sistema inclina e permite planejar a aquisição com o paciente deitado ou com carga, conforme a indicação clínica.",
    },
    {
      q: "A Hexamedical faz a manutenção depois da instalação?",
      a: "Sim. Fazemos manutenção preventiva e corretiva em todo o país, avulsa ou por contrato, com ou sem peças. Bobinas, placas e fontes vão para o nosso laboratório de reparo.",
    },
  ],
};

/* ---------- Produtos de RM ---------- */

/** A linha a que o produto pertence: migalha, ação de comparar, relacionados e contato da página de produto. */
export type ProductFamily = {
  label: string;
  href: string;
  compare: { label: string; href: string };
  /** id da seção de relacionados (âncora). */
  relatedId: string;
  relatedTitle: string;
  relatedIntro: string;
  relatedLink: string;
  contactLink: string;
  /** Cards dos produtos da linha, por slug (os `related` de cada produto apontam para eles). */
  cards: Record<string, PageCard>;
};

/** Folheto PDF da Hexamedical (comprimido por scripts/comprimir-folhetos.py), baixado pelo botão do hero. */
export type Brochure = { href: string; sizeLabel: string };

const brochure = (file: string, sizeLabel: string): Brochure => ({ href: `/media/folhetos/${file}.pdf`, sizeLabel });

/** Tamanhos dos arquivos finais em public/media/folhetos (o teste folhetos.test.tsx confere). Os veterinários e o SwiftMR entram nas páginas Vet e HexAI. */
export const brochures = {
  "o-scan-smart": brochure("o-scan-smart", "1,5 MB"),
  "s-scan-open": brochure("s-scan-open", "1,4 MB"),
  "g-scan": brochure("g-scan-open", "1,7 MB"),
  "magnifico-open": brochure("magnifico-open", "1,7 MB"),
  "magnifico-vet": brochure("magnifico-vet", "2,5 MB"),
  "o-scan-vet": brochure("o-scan-vet", "2,1 MB"),
  "vet-mr-grande-elite": brochure("vet-mr-grande-elite", "1,7 MB"),
  swiftmr: brochure("swiftmr", "0,7 MB"),
} satisfies Record<string, Brochure>;

export type ProductContent = {
  slug: string;
  name: string;
  /** Complemento do <title>: "O-scan SMART, ressonância magnética Esaote". */
  kind: string;
  family: ProductFamily;
  /** Placa técnica do hero: fabricante e linha. */
  line: string;
  description: string;
  hero: MediaImage;
  lead: string;
  /** Vazio quando o fabricante não informa números para o modelo: a faixa some. */
  facts: CompanyFact[];
  fit: { title: string; intro: string; media?: MediaImage };
  points: string[];
  specs: [string, string][];
  specSource: string;
  faq: { q: string; a: string }[];
  whatsappText: string;
  /** Folheto PDF do fabricante; sem ele o hero não mostra o botão. */
  brochure?: Brochure;
  /** Slugs de `family.cards`. */
  related: string[];
};

const rmFamily: ProductFamily = {
  label: "Ressonância magnética",
  href: RM_ROUTE,
  compare: { label: "Comparar com a linha", href: `${RM_ROUTE}#comparativo` },
  relatedId: "outras-ressonancias",
  relatedTitle: "Outras ressonâncias da linha",
  relatedIntro: "Indicação, campo, área de instalação e consumo dos quatro modelos estão lado a lado no comparativo.",
  relatedLink: "Ver o comparativo da linha",
  contactLink: "Comparar a linha de RM",
  cards: rmCards,
};

export const products: Record<string, ProductContent> = {
  "o-scan-smart": {
    slug: "o-scan-smart",
    brochure: brochures["o-scan-smart"],
    kind: "ressonância magnética Esaote",
    family: rmFamily,
    name: "O-scan SMART",
    line: "Esaote · Ressonância dedicada a extremidades",
    description:
      "O-scan SMART, ressonância Esaote dedicada a joelho, mão, punho, pé e tornozelo: 0,31 T, instalação a partir de 9 m² e consumo abaixo de 1 kW.",
    hero: heroCutouts.oScan,
    lead: "Ressonância dedicada a joelho, mão, punho, pé e tornozelo. Cabe numa sala a partir de 9 m² e consome menos de 1 kW.",
    facts: [
      { value: "0,31 T", label: "campo magnético" },
      { value: "9 m²", label: "área mínima de instalação" },
      { value: "< 1 kW", label: "consumo informado pela Esaote" },
      { value: "110/220 V", label: "alimentação" },
    ],
    fit: {
      title: "Onde o O-scan SMART faz sentido",
      intro:
        "Em clínicas de ortopedia, medicina esportiva, mão, podiatria e reumatologia, e como sala a mais em serviços de radiologia. Com as extremidades num sistema próprio, os equipamentos de corpo inteiro ficam livres para outras indicações.",
    },
    points: [
      "Joelho, mão, punho, pé e tornozelo, com uma bobina dedicada a cada região",
      "O paciente fica num assento próprio, fora do magneto, e só o membro examinado entra na abertura",
      "Instalação a partir de 9 m², com alimentação 110/220 V e consumo abaixo de 1 kW",
      "Plataforma eXP, com AgilExam e posicionamento em tempo real",
      "Recursos MAR, 3D SHARC e True-Motion",
    ],
    specs: [
      ["Fabricante", "Esaote"],
      ["Campo magnético", "0,31 T"],
      ["Gradiente", "20 mT/m"],
      ["Abertura do gantry", "18 x 34 cm"],
      ["Área de instalação", "a partir de 9 m²"],
      ["Alimentação", "110/220 V"],
      ["Consumo de energia", "menos de 1 kW"],
      ["Bobinas", "joelho, mão e punho, pé e tornozelo"],
      ["Plataforma", "eXP, AgilExam"],
    ],
    specSource: "Dados da Esaote e da base comercial da Hexamedical",
    faq: [
      {
        q: "Quanto espaço o O-scan SMART precisa?",
        a: "A instalação parte de 9 m². Layout, rede elétrica e piso são confirmados no projeto da sala, antes da compra.",
      },
      {
        q: "Quais exames ele faz?",
        a: "Exames de extremidades: joelho, mão, punho, pé e tornozelo. Para ombro, quadril e coluna, o modelo da linha é o S-scan Open.",
      },
      {
        q: "Como fica o paciente durante o exame?",
        a: "Num assento próprio, fora do magneto. Só o membro examinado entra na abertura, e a arquitetura aberta evita a sensação de túnel fechado.",
      },
      {
        q: "Ele serve como segunda ressonância de um serviço de radiologia?",
        a: "Sim. Com os exames de extremidades no O-scan SMART, o equipamento de corpo inteiro fica livre para as outras indicações.",
      },
    ],
    whatsappText: "Olá! Quero saber mais sobre o O-scan SMART.",
    related: ["s-scan-open", "magnifico-open", "g-scan"],
  },
  "s-scan-open": {
    slug: "s-scan-open",
    brochure: brochures["s-scan-open"],
    kind: "ressonância magnética Esaote",
    family: rmFamily,
    name: "S-scan Open",
    line: "Esaote · Ressonância musculoesquelética",
    description:
      "S-scan Open, ressonância aberta Esaote para joelho, ombro, quadril e coluna: 0,25 T, não usa hélio, instalação a partir de 20 m² e 2 kW em aquisição.",
    hero: heroCutouts.sScan,
    lead: "Ressonância aberta para joelho, ombro, quadril, coluna e as demais articulações. Não usa hélio e consome 2 kW em média durante a aquisição.",
    facts: [
      { value: "0,25 T", label: "campo aberto" },
      { value: "20 m²", label: "área mínima de instalação" },
      { value: "2 kW", label: "consumo médio em aquisição" },
      { value: "Sem hélio", label: "e sem risco de quench, nos materiais comerciais analisados" },
    ],
    fit: {
      title: "Onde o S-scan Open faz sentido",
      intro:
        "Em clínicas com demanda musculoesquelética que vai além das extremidades. Articulações maiores, coluna e aplicações ortopédicas ficam na mesma sala.",
      media: {
        src: "/assets/esaote/s-scan-open-detail.webp",
        width: 1200,
        height: 900,
        alt: "Profissional posiciona a bobina em um paciente deitado na mesa do S-scan Open",
      },
    },
    points: [
      "Joelho, ombro, quadril, punho e mão, tornozelo e pé",
      "Coluna cervical, torácica e lombar, e articulações temporomandibulares",
      "Mesa ampla, giratória e assimétrica, que facilita o posicionamento e o acesso ao paciente",
      "Acesso aberto que facilita procedimentos como a artrografia por RM",
      "Tecnologia eXP, SpeedUp e redução de TR, com visualização em tempo real",
      "Alimentação monofásica",
    ],
    specs: [
      ["Fabricante", "Esaote"],
      ["Campo magnético", "0,25 T, aberto"],
      ["Hélio", "não usa"],
      ["Área de instalação", "a partir de 20 m²"],
      ["Alimentação", "monofásica"],
      ["Consumo médio em aquisição", "2 kW"],
      ["Bobinas", "joelho, punho e mão, tornozelo e pé, ombro, coluna e ATM"],
      ["Tecnologia", "eXP, SpeedUp"],
    ],
    specSource: "Dados da Esaote e da base comercial da Hexamedical",
    faq: [
      {
        q: "O S-scan Open usa hélio?",
        a: "Não. O S-scan Open não usa hélio e, nos materiais comerciais analisados, não tem risco de quench.",
      },
      {
        q: "Quanto espaço ele precisa?",
        a: "A instalação parte de 20 m², com alimentação monofásica. Layout, rede elétrica e piso são confirmados no projeto da sala, antes da compra.",
      },
      {
        q: "Quanto ele consome?",
        a: "A Esaote informa consumo médio de 2 kW durante a aquisição.",
      },
      {
        q: "Qual a diferença para o O-scan SMART?",
        a: "O O-scan SMART é dedicado a extremidades. O S-scan Open cobre também ombro, quadril e coluna, para clínicas com demanda musculoesquelética mais ampla.",
      },
    ],
    whatsappText: "Olá! Quero saber mais sobre o S-scan Open.",
    related: ["o-scan-smart", "magnifico-open", "g-scan"],
  },
  "g-scan": {
    slug: "g-scan",
    brochure: brochures["g-scan"],
    kind: "ressonância magnética Esaote",
    family: rmFamily,
    name: "G-scan Open",
    line: "Esaote · Ressonância musculoesquelética com carga",
    description:
      "G-scan Open, ressonância aberta e inclinável da Esaote para coluna e articulações com o paciente deitado ou com carga: 12 bobinas, a partir de 23 m² e menos de 3 kW.",
    hero: heroCutouts.gScan,
    lead: "Ressonância aberta que inclina e examina coluna e articulações com o paciente deitado ou com carga, quando a postura pode influenciar os sintomas.",
    facts: [
      { value: "23 m²", label: "área mínima de instalação" },
      { value: "12", label: "bobinas dedicadas a coluna e articulações" },
      { value: "< 3 kW", label: "consumo informado pela Esaote" },
    ],
    fit: {
      title: "Onde o G-scan Open faz sentido",
      intro:
        "Em serviços de coluna e ortopedia que querem ver a anatomia também na posição com carga. Deitado e com carga são condições diferentes, e o exame pode registrar as duas, conforme a indicação e o protocolo clínico.",
      media: {
        src: "/assets/esaote/g-scan-open-detail.webp",
        width: 1200,
        height: 900,
        alt: "Paciente em pé no G-scan Open inclinado, durante um exame com carga",
      },
    },
    points: [
      "Coluna, joelho e demais articulações",
      "Aquisição planejada sem carga e com carga, conforme a indicação clínica",
      "Imagem dinâmica combinada ao exame com carga",
      "12 bobinas dedicadas a coluna e articulações",
      "Instalação mínima de 23 m² e consumo abaixo de 3 kW, segundo a Esaote",
    ],
    specs: [
      ["Fabricante", "Esaote"],
      ["Arquitetura", "aberta e inclinável"],
      ["Posições de exame", "deitado e com carga"],
      ["Área de instalação", "a partir de 23 m²"],
      ["Consumo de energia", "menos de 3 kW"],
      ["Bobinas", "12 bobinas dedicadas a coluna e articulações"],
    ],
    specSource: "Dados da Esaote",
    faq: [
      {
        q: "O que muda no exame com carga?",
        a: "Muitos sintomas de coluna e articulações aparecem com o peso do corpo. O G-scan Open inclina e registra a anatomia nessa posição, além da posição deitada, conforme o protocolo clínico.",
      },
      {
        q: "Quanto espaço ele precisa?",
        a: "A Esaote informa instalação mínima de 23 m². O projeto final depende da configuração e é confirmado antes da compra.",
      },
      {
        q: "Quais regiões ele examina?",
        a: "Coluna e articulações, como o joelho, com 12 bobinas dedicadas.",
      },
    ],
    whatsappText: "Olá! Quero saber mais sobre o G-scan Open.",
    related: ["s-scan-open", "o-scan-smart", "magnifico-open"],
  },
};

/** Foto de cena da seção de serviços da linha de RM (Magnifico Open em uso, da home). */
export const rmServicesMedia = homeMedia.stages.escolha;

/* ---------- Modelos veterinários WDM (página de produto) ---------- */

const asset = (src: string, width: number, height: number, alt: string): MediaImage => ({ src, width, height, alt });

/**
 * Os três sistemas WDM do site Hexamedical Vet. Os endereços são relativos ao Vet ("/tomografia/..."):
 * src/data/pages/vet.ts põe o prefixo do site (vazio no domínio Vet, /vet nos demais hosts).
 */
export const vetCards: Record<string, PageCard> = {
  "ispace-1-5t-vet": {
    title: "i_Space 1.5T-VET",
    meta: "Ressonância magnética · 1,5 T",
    body: "Ressonância veterinária para estudos de crânio, abdômen e sistema musculoesquelético.",
    href: "/ressonancia-magnetica/ispace-1-5t-vet",
    image: cutouts.ispace,
  },
  "turbotom-1s-vet": {
    title: "TurboTom 1S-VET",
    meta: "Tomografia computadorizada",
    body: "Tomografia veterinária com aquisição rápida e recursos de reconstrução descritos pela WDM.",
    href: "/tomografia/turbotom-1s-vet",
    image: cutouts.turbotom,
  },
  "turbotom-1s-lite-vet": {
    title: "TurboTom 1S LITE VET",
    meta: "Tomografia computadorizada",
    body: "Tomografia veterinária com a configuração técnica definida por projeto.",
    href: "/tomografia/turbotom-1s-lite-vet",
    image: cutouts.turbotomLite,
  },
};

/** Família de referência dos WDM (endereços relativos ao Vet); vet.ts a troca pela família de cada modalidade, com o prefixo do site. */
const vetFamily: ProductFamily = {
  label: "Ressonância Magnética",
  href: "/ressonancia-magnetica",
  compare: { label: "Ver as ressonâncias", href: "/ressonancia-magnetica" },
  relatedId: "outros-sistemas",
  relatedTitle: "Outros sistemas",
  relatedIntro: "A Hexamedical Vet reúne ressonância Esaote e WDM e tomografia WDM.",
  relatedLink: "Ver as ressonâncias",
  contactLink: "Ver as ressonâncias",
  cards: vetCards,
};

/** Fonte: src/data/wdm.ts (folders da WDM, nas páginas indicadas em sourcePages). */
export const vetProducts: Record<string, ProductContent> = {
  "ispace-1-5t-vet": {
    slug: "ispace-1-5t-vet",
    kind: "ressonância magnética veterinária WDM",
    family: vetFamily,
    name: "i_Space 1.5T-VET",
    line: "WDM · Ressonância magnética veterinária",
    description:
      "i_Space 1.5T-VET, ressonância magnética veterinária WDM de 1,5 T e 16 canais, para estudos de crânio, abdômen e sistema musculoesquelético. Contato pela Hexamedical.",
    hero: heroCutouts.ispace,
    lead: "Ressonância magnética veterinária de 1,5 T, apresentada pela WDM para estudos de crânio, abdômen e sistema musculoesquelético. A implantação e os protocolos são planejados de acordo com o serviço.",
    facts: [
      { value: "1,5 T", label: "campo magnético informado pela WDM" },
      { value: "16 canais", label: "arquitetura indicada no folder" },
    ],
    fit: {
      title: "Onde o i_Space 1.5T-VET faz sentido",
      intro:
        "Em clínicas, hospitais e universidades veterinárias que querem fazer estudos de crânio, abdômen e sistema musculoesquelético. A configuração parte das espécies atendidas, das indicações e do volume de exames.",
      media: asset("/assets/wdm/ispace-1-5t-vet-detail-2.webp", 1920, 1267, "Vista em perspectiva do sistema de ressonância veterinária WDM i_Space 1.5T-VET"),
    },
    points: [
      "Estudos cranianos",
      "Estudos abdominais",
      "Estudos musculoesqueléticos",
      "Campo de 1,5 T e arquitetura de 16 canais, segundo o folder da WDM",
      "Implantação e protocolos planejados de acordo com o serviço",
    ],
    specs: [
      ["Fabricante", "WDM"],
      ["Modalidade", "ressonância magnética veterinária"],
      ["Campo magnético", "1,5 T"],
      ["Arquitetura", "16 canais"],
      ["Estudos", "crânio, abdômen e musculoesquelético"],
    ],
    specSource: "Folder da WDM (i_Space 1.5T-VET, páginas 2 a 9)",
    faq: [
      {
        q: "Com quem eu falo sobre o i_Space 1.5T-VET?",
        a: "Com a equipe da Hexamedical, pelo WhatsApp ou por e-mail. A conversa começa pelas espécies atendidas, pelas indicações e pela sala disponível.",
      },
      {
        q: "Os dados técnicos valem para qualquer configuração?",
        a: "Os dados vêm do folder da WDM. Recursos, configuração e disponibilidade são confirmados para cada projeto.",
      },
    ],
    whatsappText: "Olá! Quero saber mais sobre o i_Space 1.5T-VET.",
    related: ["turbotom-1s-vet", "turbotom-1s-lite-vet"],
  },
  "turbotom-1s-vet": {
    slug: "turbotom-1s-vet",
    kind: "tomografia veterinária WDM",
    family: vetFamily,
    name: "TurboTom 1S-VET",
    line: "WDM · Tomografia computadorizada veterinária",
    description:
      "TurboTom 1S-VET, tomografia computadorizada veterinária WDM: tubo de 4 MHU, rotação de 0,5 s e cortes de 0,5 mm, segundo o folder. Contato pela Hexamedical.",
    hero: heroCutouts.turbotom,
    lead: "Tomografia computadorizada veterinária com aquisição rápida e recursos de reconstrução descritos pela WDM. O projeto parte do perfil de exames, do espaço e da equipe que vai operar o sistema.",
    facts: [
      { value: "4 MHU", label: "capacidade térmica do tubo indicada no folder" },
      { value: "0,5 s", label: "rotação de 360° indicada no folder" },
      { value: "0,5 mm", label: "espessura de corte indicada no folder" },
    ],
    fit: {
      title: "Onde o TurboTom 1S-VET faz sentido",
      intro:
        "Em serviços veterinários com uma rotina de tomografia exigente. Perfil de exames, sala e equipe são avaliados antes de definir a configuração.",
      media: asset("/assets/wdm/turbotom-1s-vet-detail-1.webp", 3962, 2628, "Ilustração WDM do TurboTom 1S-VET com um cão sobre a mesa de exames"),
    },
    points: [
      "Tomografia veterinária com aquisição rápida",
      "Recursos de reconstrução e análise de imagens descritos pela WDM",
      "Protocolos planejados com a equipe do serviço",
      "Tubo de 4 MHU, rotação de 360° em 0,5 s e cortes de 0,5 mm, segundo o folder",
    ],
    specs: [
      ["Fabricante", "WDM"],
      ["Modalidade", "tomografia computadorizada veterinária"],
      ["Capacidade térmica do tubo", "4 MHU"],
      ["Rotação de 360°", "0,5 s"],
      ["Espessura de corte", "0,5 mm"],
    ],
    specSource: "Folder da WDM (TurboTom 1S-VET, páginas 2 e 3)",
    faq: [
      {
        q: "Com quem eu falo sobre o TurboTom 1S-VET?",
        a: "Com a equipe da Hexamedical, pelo WhatsApp ou por e-mail. A conversa começa pelo perfil de exames, pelo espaço e pela equipe que vai operar o sistema.",
      },
      {
        q: "Os dados técnicos valem para qualquer configuração?",
        a: "Os dados vêm do folder da WDM. Recursos, configuração e disponibilidade são confirmados para cada projeto.",
      },
    ],
    whatsappText: "Olá! Quero saber mais sobre o TurboTom 1S-VET.",
    related: ["turbotom-1s-lite-vet", "ispace-1-5t-vet"],
  },
  "turbotom-1s-lite-vet": {
    slug: "turbotom-1s-lite-vet",
    kind: "tomografia veterinária WDM",
    family: vetFamily,
    name: "TurboTom 1S LITE VET",
    line: "WDM · Tomografia computadorizada veterinária",
    description:
      "TurboTom 1S LITE VET, tomografia computadorizada veterinária WDM com a configuração técnica definida por projeto. Contato pela Hexamedical.",
    hero: heroCutouts.turbotomLite,
    lead: "Tomografia computadorizada veterinária da WDM. A configuração técnica é definida conforme a aplicação clínica e a proposta comercial, e a escolha começa pela rotina do serviço.",
    facts: [],
    fit: {
      title: "Onde o TurboTom 1S LITE VET faz sentido",
      intro: "Em serviços veterinários que querem tomografia com a configuração ajustada ao perfil de exames e ao fluxo de pacientes.",
      media: asset("/assets/wdm/turbotom-1s-lite-vet-detail-2.webp", 1559, 950, "Ilustração WDM do TurboTom 1S LITE VET com animais sobre a mesa de exames"),
    },
    points: [
      "Tomografia computadorizada veterinária",
      "Configuração técnica definida por projeto, conforme a aplicação clínica",
      "Perfil de exames e fluxo de pacientes avaliados antes da proposta",
    ],
    specs: [
      ["Fabricante", "WDM"],
      ["Modalidade", "tomografia computadorizada veterinária"],
      ["Configuração técnica", "sob consulta, definida por projeto"],
    ],
    specSource: "Folder da WDM (TurboTom 1S LITE VET, páginas 2 e 3)",
    faq: [
      {
        q: "Com quem eu falo sobre o TurboTom 1S LITE VET?",
        a: "Com a equipe da Hexamedical, pelo WhatsApp ou por e-mail. A configuração parte da aplicação clínica e da rotina do serviço.",
      },
      {
        q: "Qual a diferença para o TurboTom 1S-VET?",
        a: "O folder do TurboTom 1S-VET traz os dados do tubo, da rotação e do corte. No 1S LITE VET a configuração técnica é definida por projeto, junto com a proposta.",
      },
    ],
    whatsappText: "Olá! Quero saber mais sobre o TurboTom 1S LITE VET.",
    related: ["turbotom-1s-vet", "ispace-1-5t-vet"],
  },
};

/** Páginas de produto de /solucoes/:slug: só as ressonâncias humanas. Os modelos veterinários vivem no site Vet (src/data/pages/vet.ts). */
export const productPages: Record<string, ProductContent> = { ...products };

/* ---------- Demais linhas ---------- */

/** Uma seção da página de linha: grade de cards, lista de pontos ou só o texto. */
export type LineSection = {
  id: string;
  title: string;
  intro?: string;
  media?: MediaImage;
  cards?: PageCard[];
  points?: string[];
  /** Ficha técnica do fabricante, sempre com a fonte. */
  specs?: { caption: string; source: string; rows: [string, string][] };
};

export type LineContent = {
  slug: string;
  /** h1 do hero. */
  title: string;
  /** Último item da migalha. */
  crumb: string;
  /** Título da aba (sem o " | Hexamedical"). */
  docTitle: string;
  description: string;
  /** Placa técnica do hero: fabricantes e linha. */
  eyebrow: string;
  lead: string;
  hero?: MediaImage;
  /** Ação secundária do hero. */
  secondary: { label: string; href: string };
  /** Folheto em PDF, baixado por um botão a mais no hero. */
  brochure?: Brochure;
  sections: LineSection[];
  faq?: { q: string; a: string }[];
  whatsappText: string;
  contactTitle: string;
  /** Texto do primeiro caminho do fechamento; sem ele, vale o da home ("A conversa começa pelo projeto da sala", próprio das páginas de RM). */
  contactBody?: string;
};

/** Sem arquivo de ficha técnica no repositório: cada modelo pede a ficha pelo WhatsApp, com o nome dele na mensagem. */
const injector = (title: string, body: string): PageCard => ({
  title,
  meta: "Pedir ficha técnica pelo WhatsApp",
  body,
  href: whatsappHref(`Olá! Quero receber a ficha técnica da injetora ${title}.`),
});

/** Imagens das páginas SwiftMR, JLK e Radiobotics e dos cards da HexAI. Capturas de tela dos folhetos de 2026-12-11 (ver public/media/home/SOURCES.md). */
const swiftmrHero: MediaImage = {
  src: "/media/home/showroom/hexai-comparativo.webp",
  width: 1049,
  height: 580,
  alt: "O mesmo corte axial de coluna lombar em varredura acelerada, sem e com o SwiftMR: à direita, a imagem com menos ruído",
  screen: true,
};
const jlkHero: MediaImage = {
  src: "/media/hexai/jlk-mamografia-suspeito-alto.webp",
  width: 1255,
  height: 1736,
  alt: "Mamografia nas incidências CC e MLO com o resultado do JBD-01K: mapa de calor sobre o achado, Confidence Score 0.93 e densidade mamária B",
  screen: true,
};
const radioboticsHero: MediaImage = {
  src: "/media/hexai/radiobotics-relatorio-resumo.webp",
  width: 983,
  height: 746,
  alt: "Relatório visual do RBfracture com três radiografias de joelho: achados marcados em vermelho e a lista de fratura, luxação, derrame e lipohemartrose detectados ou não",
  screen: true,
};
const vunoHero: MediaImage = {
  src: "/media/hexai/vuno-interface.webp",
  width: 1121,
  height: 591,
  alt: "Interface do VUNO Med-Chest X-Ray: lista de exames à esquerda, radiografia de tórax com um nódulo marcado em mapa de calor e a pontuação de anormalidade à direita",
  screen: true,
};
const vunoPacs: MediaImage = {
  src: "/media/hexai/vuno-pacs.webp",
  width: 1093,
  height: 613,
  alt: "Resultado do VUNO Med-Chest X-Ray aberto no PACS: radiografia de tórax com opacidade intersticial marcada nos dois pulmões",
  screen: true,
};
const careverseCard: MediaImage = {
  src: "/media/careverse/coronary-cta.webp",
  width: 640,
  height: 360,
  alt: "Tela Coronary CTA do Careverse com análise do grau de estenose na descendente anterior",
};

/** As cinco etapas da implantação do SwiftMR, na página da HexAI e na do SwiftMR. */
const swiftmrSteps: PageCard[] = [
  { title: "Vistoria de pré-instalação", meta: "Etapa 1", body: "Levantamento das necessidades do serviço, IP fixo e PACS." },
  { title: "Instalação e conexão", meta: "Etapa 2", body: "Gateway (PC) instalado e ligado em rede à ressonância e ao PACS." },
  { title: "Configuração do protocolo", meta: "Etapa 3", body: "Ajuste do protocolo de ressonância magnética." },
  { title: "Otimização e personalização", meta: "Etapa 4", body: "Otimização de nitidez e redução de ruído na configuração." },
  { title: "Monitoramento", meta: "Etapa 5", body: "Acompanhamento do uso e da satisfação da equipe." },
];

const SUPPORT_NOTE = "Ferramenta de apoio. A interpretação dos exames e o laudo seguem com o médico.";

export const lines: Record<string, LineContent> = {
  /** Nota Injetoras Medtron Accutron + lista de modelos do site atual (/bombas-injetoras/). */
  "bombas-injetoras": {
    slug: "bombas-injetoras",
    title: "Bombas injetoras de contraste",
    crumb: "Bombas injetoras",
    docTitle: "Bombas injetoras de contraste Accutron",
    description:
      "Injetoras de contraste Medtron Accutron para ressonância magnética, tomografia e hemodinâmica: Accutron MR não magnética para salas de até 3 T, CT e CT-D para tomografia e HP 832.",
    eyebrow: "Medtron · Injetoras de contraste Accutron",
    lead: "Injetoras de contraste Medtron, da família Accutron, para ressonância magnética, tomografia e hemodinâmica. A indicação começa pelo uso: tomografia, ressonância ou angiografia e hemodinâmica.",
    hero: heroCutouts.accutron,
    secondary: { label: "Ver os modelos", href: "/solucoes/bombas-injetoras#ressonancia" },
    sections: [
      {
        id: "ressonancia",
        title: "Ressonância magnética",
        intro: "Injetoras para a sala de ressonância. A Accutron MR é totalmente não magnética e trabalha em salas de até 3 T.",
        cards: [
          injector("Accutron MR Compact", "Design compacto, para salas de ressonância com pouco espaço."),
          injector("Accutron MR3", "Três modos de operação."),
          injector(
            "Accutron MR",
            "Totalmente não magnética, para salas de ressonância de alto campo, até 3 T. Funciona a bateria, com controle sem fio e cabeça dupla para contraste e soro.",
          ),
          injector("MRI 880", "Alta precisão de fluxo, com controle eletrônico."),
        ],
      },
      {
        id: "tomografia",
        title: "Tomografia",
        intro: "Injetoras de cabeça simples ou dupla para a sala de tomografia.",
        cards: [
          injector("Accutron CT-D Vision", "Tela sensível ao toque, rastreabilidade e integração com RIS e PACS."),
          injector("Accutron CT", "Um canal e controle sem fio."),
          injector("Accutron CT-D", "Dois canais independentes, com cabeça dupla para contraste e soro e controle sem fio."),
          injector("CT 871", "Alta precisão de fluxo, com controle eletrônico."),
        ],
      },
      {
        id: "hemodinamica",
        title: "Hemodinâmica",
        intro: "Injetora de alta pressão para angiografia e hemodinâmica.",
        cards: [injector("HP 832", "Compacta e fácil de deslocar.")],
      },
    ],
    faq: [
      {
        q: "A injetora pode ficar dentro da sala de ressonância?",
        a: "A Accutron MR é totalmente não magnética e foi feita para salas de ressonância de até 3 T. Funciona a bateria e tem controle sem fio.",
      },
      {
        q: "Quais modelos têm cabeça dupla?",
        a: "A Accutron CT-D, na tomografia, e a Accutron MR, na ressonância, têm cabeça dupla para contraste e soro.",
      },
      {
        q: "Como eu recebo a ficha técnica de um modelo?",
        a: "Clique ou toque no modelo para abrir a conversa no WhatsApp com o nome dele, ou fale com a equipe por e-mail.",
      },
    ],
    whatsappText: "Olá! Quero ajuda para escolher uma bomba injetora de contraste.",
    contactTitle: "Receber a proposta da injetora para o seu equipamento",
    contactBody: "Diga em que equipamento a injetora vai trabalhar e a equipe prepara a proposta pelo WhatsApp.",
  },

  /** Notas Raio-X Digital DRGEM e Placas DR; Mindray pelo site atual (/mindray/), sem "o sistema móvel mais capaz do mercado" e sem estoque. */
  "radiografia-digital": {
    slug: "radiografia-digital",
    title: "Radiografia digital",
    crumb: "Radiografia digital",
    docTitle: "Radiografia digital DRGEM, Rayence e Mindray",
    description:
      "Radiografia digital DRGEM com detector de painel plano, geradores de 32, 40 ou 52 kW e opções móveis para o leito e a UTI; placas DR Rayence e a linha Mindray.",
    eyebrow: "DRGEM · Rayence · Mindray",
    lead: "Sistemas DRGEM de radiografia digital direta para a sala de raio-X, o leito e a UTI, placas DR Rayence e a linha Mindray. A indicação começa pelo uso: sala fixa, leito e UTI ou projeto completo.",
    hero: heroCutouts.digieye,
    secondary: { label: "Ver os sistemas DRGEM", href: "/solucoes/radiografia-digital#drgem" },
    sections: [
      {
        id: "drgem",
        title: "Sistemas DRGEM",
        intro: "A linha principal de radiografia digital da Hexamedical: sistemas DR com detector de painel plano, fixos e móveis.",
        cards: [
          { title: "XVISION-525", body: "Sistema DRGEM de radiografia digital direta, com detector de painel plano." },
          { title: "TOPAZ", meta: "Móvel e motorizado", body: "Opção móvel e motorizada para exames à beira do leito e na UTI." },
          { title: "RAYMO", meta: "Móvel e motorizado", body: "Outra opção móvel e motorizada da DRGEM para o leito e a UTI." },
        ],
      },
      {
        id: "recursos",
        title: "O que os sistemas DRGEM trazem",
        points: [
          "Radiografia digital direta (DR), com detector de painel plano de alta sensibilidade",
          "Gerador de alta frequência de 32, 40 ou 52 kW, conforme a necessidade da clínica",
          "Software de processamento de imagem voltado à redução de dose",
          "Opções fixas para a sala de raio-X e móveis motorizadas para o leito e a UTI",
        ],
      },
      {
        id: "placas",
        title: "Placas DR Rayence",
        intro:
          "Para a radiografia com placas DR, a linha que a Hexamedical indica em projetos novos é a Rayence. Modelo e configuração são definidos com a nossa equipe.",
      },
      {
        id: "mindray",
        title: "Linha Mindray",
        intro:
          "A Hexamedical também oferece a radiografia digital Mindray, com sistemas fixos, um sistema móvel e detector sem fio. Disponibilidade e configuração são confirmadas com a equipe comercial.",
        cards: [
          {
            title: "DigiEye 350",
            meta: "Sistema fixo",
            body: "Controle por toque e sincronismo automático entre tubo e detector.",
            image: cutouts.digieye,
          },
          {
            title: "DigiEye 330",
            meta: "Sistema fixo",
            body: "Conectividade remota MiCo+.",
            image: asset("/assets/esaote/mindray-digieye-330.png", 969, 771, "Sistema de radiografia digital Mindray DigiEye 330"),
          },
          {
            title: "MobiEye 700",
            meta: "Sistema móvel",
            body: "Passa por obstáculos de 2 cm e sobe inclinações de 12°.",
            image: asset("/assets/esaote/mindray-mobieye-700.png", 819, 1024, "Sistema móvel de radiografia digital Mindray MobiEye 700"),
          },
          {
            title: "Detector sem fio",
            meta: "Detector flat panel",
            body: "CsI e TFT, 3,3 kg, resistente a líquidos e a quedas de 1 m, compatível com sistemas fixos e móveis.",
            image: asset("/assets/esaote/mindray-detector.png", 819, 1024, "Detector flat panel sem fio da Mindray"),
          },
        ],
      },
    ],
    faq: [
      {
        q: "Tem opção móvel para o leito e a UTI?",
        a: "Sim. O TOPAZ e o RAYMO, da DRGEM, são móveis e motorizados, para exames à beira do leito e na UTI. Na linha Mindray, o sistema móvel é o MobiEye 700.",
      },
      {
        q: "Qual é a potência do gerador?",
        a: "Os sistemas DRGEM têm gerador de alta frequência de 32, 40 ou 52 kW, escolhido conforme a necessidade da clínica.",
      },
      {
        q: "É radiografia digital direta?",
        a: "Sim. Os sistemas DRGEM são DR, com detector de painel plano de alta sensibilidade.",
      },
    ],
    whatsappText: "Olá! Quero ajuda para escolher um sistema de radiografia digital.",
    contactTitle: "Falar com a equipe sobre a sua sala de raio-X",
    contactBody: "Conte o tipo de exame e o espaço que você tem, e a equipe indica o sistema pelo WhatsApp.",
  },

  /**
   * OsteoSys PRIMUS: fatos da página oficial do fabricante (osteosys.com/product/primus/, versão coreana, mais completa que a
   * inglesa), consultada em 2026-12-16. Fotos reais do equipamento instalado num cliente (sala e console, sem identificar o local).
   * Composição corporal (gordura e massa magra) fica fora até o CEO confirmar o software vendido (nota Densitometria do cérebro).
   */
  densitometria: {
    slug: "densitometria",
    title: "Densitometria óssea",
    crumb: "Densitometria",
    docTitle: "Densitometria óssea DXA OsteoSys PRIMUS",
    description:
      "Densitômetro DXA OsteoSys PRIMUS, de feixe em leque com detector de 16 canais, para medir a densidade mineral óssea no diagnóstico de osteoporose: coluna, fêmur, antebraço e corpo inteiro, com instalação e manutenção pela Hexamedical.",
    eyebrow: "OsteoSys PRIMUS · DXA de feixe em leque",
    lead: "O OsteoSys PRIMUS mede a densidade mineral óssea por DXA, exame essencial no diagnóstico de osteoporose. Coluna em cerca de 30 segundos, com resultados em T-score e Z-score e envio ao PACS.",
    hero: asset("/media/densitometria/primus-sala.webp", 1150, 862, "Densitômetro ósseo OsteoSys PRIMUS instalado numa sala de exames"),
    secondary: { label: "Ver a ficha técnica", href: "/solucoes/densitometria#ficha" },
    sections: [
      {
        id: "primus",
        title: "OsteoSys PRIMUS",
        intro:
          "Densitômetro DXA de feixe em leque estreito, com detector de 16 canais, que mede a densidade mineral óssea da coluna ao corpo inteiro. A mesa é baixa, o que facilita a subida de pacientes idosos e de baixa estatura.",
        media: asset("/media/densitometria/primus-console.webp", 960, 1280, "Console de comandos do densitômetro OsteoSys PRIMUS sobre a mesa de exame"),
        points: [
          "Coluna AP em cerca de 30 segundos e fêmur em cerca de 25 segundos",
          "Reprodutibilidade de até 1,0% (coeficiente de variação)",
          "Resultados em T-score e Z-score, com FRAX e relatório de evolução do paciente",
          "Envio das imagens e dos resultados em DICOM para o PACS",
        ],
      },
      {
        id: "exames",
        title: "Exames",
        intro: "Tempos do fabricante, com variação de 2 segundos. No corpo inteiro, o tempo depende da altura do paciente.",
        cards: [
          { title: "Coluna", meta: "AP em 30 s", body: "Coluna AP e lateral, com avaliação de fratura vertebral (VFA)." },
          { title: "Fêmur", meta: "25 s", body: "Fêmur e fêmur duplo, com análise do quadril." },
          { title: "Antebraço", meta: "23 s", body: "Densidade mineral óssea do antebraço." },
          { title: "Corpo inteiro", meta: "7 a 11 min", body: "Densidade mineral óssea de corpo inteiro: 7 minutos no modo ergonômico e 11 no padrão." },
        ],
      },
      {
        id: "ficha",
        title: "Ficha técnica",
        intro: "Dados de referência do fabricante. A configuração final é confirmada com a nossa equipe.",
        specs: {
          caption: "Ficha técnica do OsteoSys PRIMUS",
          source: "página do PRIMUS no site da OsteoSys (osteosys.com/product/primus), consultada em 16/12/2026",
          rows: [
            ["Método", "DXA de feixe em leque estreito (narrow fan beam)"],
            ["Detector", "16 canais"],
            ["Exames", "Corpo inteiro, coluna AP, fêmur e fêmur duplo, antebraço, coluna lateral e VFA"],
            ["Tempo de exame", "Coluna AP 30 s, fêmur 25 s e antebraço 23 s (± 2 s); corpo inteiro 7 min (ergonômico) ou 11 min (padrão)"],
            ["Reprodutibilidade", "≤ 1,0% C.V."],
            ["Resultados", "DMO, CMO, IMC, T-score, Z-score, área e análise do quadril"],
            ["Software", "Ortopedia, pediatria, FRAX, mapa de cores, exame ergonômico, relatório de evolução, DICOM e PACS"],
            ["Opcional", "TBS iNsight™"],
            ["Área de varredura", "2020 × 580 mm (opcional 2020 × 620 mm)"],
            ["Dimensões", "2784 × 1045 × 1258 mm (padrão) ou 2284 × 1045 × 1258 mm (SB)"],
            ["Peso", "210 kg"],
            ["Alimentação", "110 ou 220 VAC (± 10%)"],
          ],
        },
      },
      {
        id: "instalacao",
        title: "Instalação e manutenção",
        intro: "A Hexamedical acompanha o densitômetro da sala ao suporte.",
        points: [
          "Projeto da sala antes da compra: área, rede elétrica e requisitos de instalação, conforme o fabricante",
          "Instalação pela equipe técnica da Hexamedical",
          "Manutenção preventiva e corretiva em todo o território nacional, avulsa ou por contrato",
        ],
      },
    ],
    faq: [
      {
        q: "Qual densitômetro a Hexamedical oferece?",
        a: "O OsteoSys PRIMUS, um densitômetro DXA de feixe em leque estreito com detector de 16 canais, para densidade mineral óssea da coluna, do fêmur, do antebraço e do corpo inteiro.",
      },
      {
        q: "Quanto tempo leva o exame?",
        a: "Pelo fabricante, a coluna AP leva cerca de 30 segundos, o fêmur 25 e o antebraço 23, com variação de 2 segundos. O corpo inteiro leva de 7 a 11 minutos, conforme o modo e a altura do paciente.",
      },
      {
        q: "O PRIMUS calcula o FRAX?",
        a: "Sim. O software traz T-score, Z-score e FRAX. A interpretação do exame e o laudo seguem com o médico.",
      },
      {
        q: "O exame vai para o meu PACS?",
        a: "Sim. O PRIMUS envia as imagens e os resultados em DICOM para o PACS do serviço.",
      },
      {
        q: "Que espaço e energia o equipamento precisa?",
        a: "O PRIMUS mede 2784 × 1045 × 1258 mm na versão padrão (a SB tem 2284 mm de largura), pesa 210 kg e funciona em 110 ou 220 VAC. O layout da sala é confirmado no projeto com a nossa equipe.",
      },
    ],
    whatsappText: "Olá! Quero saber mais sobre o densitômetro OsteoSys PRIMUS para a minha clínica.",
    contactTitle: "Quero o densitômetro OsteoSys PRIMUS",
    contactBody: "Conte o perfil de exames da clínica e a equipe responde sobre o densitômetro pelo WhatsApp.",
  },

  /** Nota IA VUNO HexAI + SwiftMR do site atual (/hexai/), sem percentual de produtividade e sem prometer resultado clínico. */
  hexai: {
    slug: "hexai",
    title: "HexAI",
    crumb: "HexAI",
    docTitle: "HexAI, inteligência artificial para diagnóstico por imagem",
    description:
      "HexAI: Careverse, SwiftMR, JLK JBD-01K e Radiobotics RBfracture, mais módulos VUNO de apoio à análise de cérebro, tórax e idade óssea.",
    eyebrow: "Careverse · SwiftMR · JLK · Radiobotics · VUNO",
    lead: "Inteligência artificial de apoio ao diagnóstico por imagem: Careverse, SwiftMR para ressonância, JLK para mamografia e Radiobotics para raio-X, mais módulos VUNO de apoio à análise de cérebro, tórax e idade óssea.",
    /** Comparativo do site oficial (varredura-hexai.png) só com os dois cortes acelerados, sem os tempos: mostra a redução de ruído. */
    hero: {
      src: "/media/home/showroom/hexai-comparativo.webp",
      width: 1049,
      height: 580,
      alt: "O mesmo corte axial de coluna lombar em varredura acelerada, sem e com o SwiftMR: à direita, a imagem com menos ruído",
      screen: true,
    },
    secondary: { label: "Ver a implantação", href: "/solucoes/hexai#implantacao" },
    sections: [
      {
        id: "solucoes",
        title: "Soluções HexAI",
        intro: "Cinco soluções de inteligência artificial, cada uma com a sua página.",
        cards: [
          { title: "Careverse", meta: "Cardiovascular e neurológica", body: "Plataforma de inteligência artificial para exames cardiovasculares e neurológicos.", href: "/solucoes/careverse", image: careverseCard },
          { title: "SwiftMR", meta: "Ressonância magnética", body: "Acelera a aquisição dos exames em ressonâncias de todas as marcas e modelos.", href: "/solucoes/swiftmr", image: swiftmrHero },
          { title: "JLK JBD-01K", meta: "Mamografia", body: "Apoio à leitura de mamografias, com percentual de probabilidade e densidade mamária.", href: "/solucoes/jlk", image: jlkHero },
          { title: "Radiobotics RBfracture™", meta: "Raio-X musculoesquelético", body: "Apoio à detecção de fraturas, luxações e derrames articulares em radiografias.", href: "/solucoes/radiobotics", image: radioboticsHero },
          { title: "VUNO", meta: "Tórax, cérebro e idade óssea", body: "Apoio à leitura do raio-X de tórax, com 8 achados anormais, e módulos para cérebro e idade óssea.", href: "/solucoes/vuno", image: vunoHero },
        ],
      },
      {
        id: "swiftmr",
        title: "SwiftMR na ressonância magnética",
        intro: "O SwiftMR acelera a aquisição dos exames de ressonância. Os ajustes de imagem entram na configuração, durante a implantação.",
        points: [
          "Acelera a aquisição dos exames de ressonância magnética",
          "Compatível com todas as marcas e modelos de ressonância magnética",
          "Uma licença por equipamento",
          "Conexão por um gateway (PC) na mesma rede da ressonância e do PACS",
        ],
      },
      {
        id: "implantacao",
        title: "Implantação do SwiftMR",
        intro: "Cinco etapas, da vistoria ao acompanhamento do uso.",
        cards: swiftmrSteps,
      },
      {
        id: "vuno",
        title: "Módulos VUNO",
        intro: "Ferramentas de apoio à análise e ao fluxo de trabalho da equipe. A interpretação dos exames e o laudo seguem com o médico. Os detalhes estão na página da VUNO.",
        cards: [
          { title: "DeepBrain", meta: "Cérebro", body: "Análise de volume e atrofia cerebral, como apoio na avaliação de demência e Alzheimer." },
          {
            title: "Chest X-ray",
            meta: "Radiografia de tórax",
            body: "Detecção assistida de nódulos, opacidades, pneumotórax, fibrose e outras alterações pulmonares.",
          },
          { title: "BoneAge", meta: "Idade óssea", body: "Avaliação automatizada da idade óssea." },
        ],
      },
    ],
    faq: [
      {
        q: "A HexAI substitui o radiologista?",
        a: "A HexAI apoia a análise e o fluxo de trabalho da equipe. A interpretação dos exames e o laudo seguem com o médico.",
      },
      {
        q: "O SwiftMR funciona na minha ressonância?",
        a: "O SwiftMR é compatível com todas as marcas e modelos de ressonância magnética. A vistoria de pré-instalação confere a rede, o IP fixo e o PACS do serviço.",
      },
      {
        q: "Como é o licenciamento?",
        a: "Uma licença por equipamento de ressonância.",
      },
    ],
    whatsappText: "Olá! Quero conhecer a HexAI para o meu serviço de imagem.",
    contactTitle: "Quero conhecer a HexAI",
    contactBody: "Conte qual exame o seu serviço faz e a equipe indica o módulo de inteligência artificial que se aplica.",
  },

  /** SwiftMR: fatos do folheto do SwiftMR (HexAI, 2026-12-11) e da seção swiftmr/implantacao da HexAI. Números do folheto sempre com "até". */
  swiftmr: {
    slug: "swiftmr",
    title: "SwiftMR",
    crumb: "SwiftMR",
    docTitle: "SwiftMR, inteligência artificial para ressonância magnética",
    description:
      "SwiftMR, da HexAI: inteligência artificial que reduz o tempo de digitalização e melhora a qualidade da imagem na ressonância magnética, sem trocar o hardware e em equipamentos de todas as marcas e modelos.",
    eyebrow: "HexAI · Ressonância magnética",
    lead: "O SwiftMR é uma inteligência artificial que reduz o tempo de digitalização e melhora a qualidade da imagem da ressonância magnética, sem precisar trocar o hardware. É compatível com todas as marcas e modelos.",
    hero: swiftmrHero,
    secondary: { label: "Ver como se integra", href: "/solucoes/swiftmr#integracao" },
    brochure: brochures.swiftmr,
    sections: [
      {
        id: "desafios",
        title: "Desafios que o SwiftMR ataca",
        intro: "Os quatro problemas da radiologia de hoje que o SwiftMR ataca.",
        cards: [
          { title: "Filas e atrasos", body: "Longos tempos de espera dificultam a entrega de cuidados de qualidade." },
          { title: "Estresse do paciente", body: "Barulho e claustrofobia durante o exame levam a repetições e atrasos." },
          { title: "Reembolso baixo", body: "Baixos reembolsos reduzem a lucratividade dos serviços de ressonância." },
          { title: "Equipamento novo é caro", body: "Equipamentos novos exigem altos investimentos e adaptações físicas." },
        ],
      },
      {
        id: "o-que-faz",
        title: "O que o SwiftMR faz",
        intro: "Uma IA que reduz o tempo de aquisição e melhora a qualidade da imagem sem trocar o hardware.",
        points: [
          "Redução de até 50% no tempo de exame, com mais conforto para o paciente",
          "Aumento de até 40% na produtividade e no faturamento",
          "Protocolos padronizados, que facilitam o uso por profissionais com diferentes níveis de experiência",
          "Compatível com todas as marcas e modelos de ressonância magnética",
        ],
      },
      {
        id: "integracao",
        title: "Como se integra ao fluxo de trabalho",
        intro: "Um gateway (PC) fica entre a ressonância e o PACS. As imagens DICOM anonimizadas vão para o processamento na nuvem do SwiftMR e voltam para o PACS. O radiologista continua no fluxo de sempre.",
        points: [
          "A imagem é processada e devolvida em menos de 2 minutos",
          "A anonimização acontece no serviço: os dados do paciente não saem dele, e só os dados de pixel da imagem vão para o processamento",
          "Limpeza automática dos dados após 24 horas",
          "Compatível com GDPR e HIPAA",
        ],
      },
      {
        id: "implantacao",
        title: "Implantação do SwiftMR",
        intro: "Cinco etapas, da vistoria ao acompanhamento do uso.",
        cards: swiftmrSteps,
      },
    ],
    faq: [
      {
        q: "O SwiftMR funciona na minha ressonância?",
        a: "O SwiftMR é compatível com todas as marcas e modelos de ressonância magnética. A vistoria de pré-instalação confere a rede, o IP fixo e o PACS do serviço.",
      },
      {
        q: "Preciso trocar o equipamento?",
        a: "Não. A proposta do SwiftMR é reduzir o tempo de digitalização e melhorar a qualidade da imagem sem trocar o hardware.",
      },
      {
        q: "As imagens vão para a nuvem?",
        a: "Sim, anonimizadas. O gateway retira os dados do paciente antes do envio, só os dados de pixel são processados na nuvem do SwiftMR e há limpeza automática após 24 horas. A imagem volta ao PACS em menos de 2 minutos.",
      },
      {
        q: "Como é o licenciamento?",
        a: "Uma licença por equipamento de ressonância.",
      },
    ],
    whatsappText: "Olá! Quero conhecer o SwiftMR para a ressonância do meu serviço.",
    contactTitle: "Quero conhecer o SwiftMR",
    contactBody: "Conte qual ressonância o seu serviço usa e a equipe explica como o SwiftMR se integra a ela.",
  },

  /** JLK JBD-01K: folheto do JBD-01K (2026-12-11). O folheto não traz estudos nem números de acurácia. Só a JLK e a Hexamedical aparecem. */
  jlk: {
    slug: "jlk",
    title: "JLK JBD-01K",
    crumb: "JLK JBD-01K",
    docTitle: "JLK JBD-01K, inteligência artificial para mamografia",
    description:
      "JLK JBD-01K, da HexAI: software de inteligência artificial que apoia o radiologista na mamografia, com percentual de probabilidade de nódulos e microcalcificações e avaliação automatizada da densidade mamária, instalado no próprio serviço.",
    eyebrow: "HexAI · Mamografia",
    lead: "O JBD-01K é o software de inteligência artificial da JLK para mamografia. Ele apoia o radiologista com o percentual de probabilidade de nódulos e microcalcificações e com a avaliação automatizada da densidade mamária.",
    hero: jlkHero,
    secondary: { label: "Ver a ficha", href: "/solucoes/jlk#ficha" },
    sections: [
      {
        id: "analisa",
        title: "O que o JBD-01K analisa",
        intro: "A solução identifica e quantifica, de forma objetiva, o que merece atenção na mamografia.",
        cards: [
          { title: "Nódulos mamários", meta: "Percentual de probabilidade", body: "Identifica nódulos e informa o percentual de probabilidade de cada achado." },
          { title: "Microcalcificações", meta: "Percentual de probabilidade", body: "Identifica microcalcificações e informa o percentual de probabilidade de cada achado." },
          { title: "Densidade mamária", meta: "Avaliação automatizada", body: "Identifica a densidade da mama de forma automática e padronizada, útil nas mamas densas, em que as lesões são mais difíceis de detectar." },
        ],
      },
      {
        id: "relatorio",
        title: "O relatório da análise",
        intro:
          "O relatório é simples e direto: indica suspeita ou ausência de lesão, com percentuais de probabilidade e níveis de suspeição. Os três cenários abaixo são capturas ilustrativas.",
        cards: [
          {
            title: "Sem lesão identificada",
            meta: "Exemplo ilustrativo",
            body: "Normalidade mamográfica: Confidence Score 0.00 e nenhuma marcação nas imagens.",
            image: { src: "/media/hexai/jlk-mamografia-normal.webp", width: 824, height: 1098, alt: "Mamografia sem achados no JBD-01K: Confidence Score 0.00 e nenhuma marcação" },
          },
          {
            title: "Baixa probabilidade de lesão",
            meta: "Exemplo ilustrativo",
            body: "Mínima suspeição: Confidence Score 0.62, com o achado marcado em mapa de calor.",
            image: { src: "/media/hexai/jlk-mamografia-suspeito-baixo.webp", width: 824, height: 1098, alt: "Mamografia com baixa probabilidade de lesão no JBD-01K: Confidence Score 0.62 e achado marcado em verde" },
          },
          {
            title: "Alta probabilidade de lesão",
            meta: "Exemplo ilustrativo",
            body: "Achados sinalizados: Confidence Score 0.93, com os achados marcados em mapa de calor.",
            image: { src: "/media/hexai/jlk-mamografia-suspeito-alto.webp", width: 1255, height: 1736, alt: "Mamografia com alta probabilidade de lesão no JBD-01K: Confidence Score 0.93 e achados marcados em vermelho" },
          },
        ],
      },
      {
        id: "como-funciona",
        title: "Como funciona",
        intro: "O JBD-01K entra no fluxo que o serviço já tem.",
        points: [
          "Instalação local (on-premise), sem nuvem: o processamento fica dentro do serviço e as imagens não vão a servidores externos",
          "Mais conformidade com as políticas de privacidade e com a LGPD",
          "Durante o exame, o mamógrafo envia as imagens ao PACS e à IA ao mesmo tempo",
          "A análise leva cerca de 5 minutos",
          "O resultado volta ao PACS como imagem Secondary Capture, e o radiologista o vê no fluxo habitual, sem plataforma adicional",
          SUPPORT_NOTE,
        ],
      },
      {
        id: "ficha",
        title: "Ficha do JBD-01K",
        intro: "Dados do fabricante.",
        specs: {
          caption: "Ficha do JLK JBD-01K",
          source: "folheto do JBD-01K, da JLK",
          rows: [
            ["Fabricante", "JLK"],
            ["Registro Anvisa", "81756780003"],
            ["Exames", "Mamografia, nas incidências CC e MLO"],
            ["Análise", "Nódulos mamários e microcalcificações, com percentual de probabilidade, e densidade mamária automatizada"],
            ["Instalação", "Local (on-premise), sem nuvem"],
            ["Integração", "PACS, com retorno da imagem em Secondary Capture"],
            ["Tempo de análise", "Cerca de 5 minutos"],
          ],
        },
      },
    ],
    faq: [
      {
        q: "O JBD-01K faz o laudo?",
        a: "Não. É uma ferramenta de apoio ao radiologista. A interpretação dos exames e o laudo seguem com o médico.",
      },
      {
        q: "As imagens saem do serviço?",
        a: "Não. A instalação é local (on-premise), sem dependência de nuvem, e as imagens não são enviadas a servidores externos.",
      },
      {
        q: "Onde o radiologista vê o resultado?",
        a: "No PACS, no fluxo habitual. O sistema devolve ao PACS uma imagem Secondary Capture, sem plataformas adicionais.",
      },
      {
        q: "Quanto tempo leva a análise?",
        a: "Cerca de 5 minutos, a partir do envio das imagens pelo mamógrafo.",
      },
    ],
    whatsappText: "Olá! Quero conhecer o JLK JBD-01K para a mamografia do meu serviço.",
    contactTitle: "Quero conhecer o JLK JBD-01K",
    contactBody: "Conte como é a mamografia do seu serviço e a equipe responde sobre o JLK JBD-01K.",
  },

  /** Radiobotics RBfracture™: folheto do RBfracture (2026-12-11). Números atribuídos ao fabricante; o 93%/91% do bloco principal fica de fora (o folheto não informa a base). */
  radiobotics: {
    slug: "radiobotics",
    title: "Radiobotics RBfracture™",
    crumb: "Radiobotics RBfracture",
    docTitle: "Radiobotics RBfracture, inteligência artificial para raio-X",
    description:
      "Radiobotics RBfracture™, da HexAI: software de inteligência artificial que apoia a detecção de fraturas, luxações, derrames articulares e lipohemartrose em radiografias musculoesqueléticas de pacientes pediátricos e adultos.",
    eyebrow: "HexAI · Raio-X musculoesquelético",
    lead: "O RBfracture™ é um software de detecção e diagnóstico com IA que ajuda profissionais de saúde a encontrar achados relacionados a trauma na revisão de radiografias musculoesqueléticas, em pacientes pediátricos e adultos.",
    hero: radioboticsHero,
    secondary: { label: "Ver a ficha", href: "/solucoes/radiobotics#ficha" },
    sections: [
      {
        id: "detecta",
        title: "O que o RBfracture detecta",
        intro: "Quatro tipos de achado, nas regiões que a Radiobotics informa.",
        cards: [
          {
            title: "Fraturas",
            meta: "Regiões",
            body: "Quadril, pélvis, fêmur, joelho, tíbia, mão, pulso, dedos, cotovelo, úmero, pé, tornozelo, dedos dos pés, antebraço, ombro, costelas, coluna torácica e lombar.",
          },
          {
            title: "Luxações",
            meta: "Regiões",
            body: "Ombro, cotovelo, pulso, mão e dedos, pélvis e quadris, joelho, tornozelo e pé e dedos dos pés.",
          },
          { title: "Derrames articulares", meta: "Regiões", body: "Joelhos e cotovelos." },
          { title: "Lipohemartrose", meta: "Região", body: "Joelhos." },
        ],
      },
      {
        id: "resultados",
        title: "Resultados das validações",
        intro:
          "Números de validações internas, segundo a Radiobotics, fabricante do software. Cada validação tem o seu próprio conjunto de casos, indicado em cada card.",
        cards: [
          {
            title: "Fraturas de Jones",
            meta: "Validação interna de 665 casos de pés",
            body: "Sensibilidade de 100% e especificidade de 97% na detecção de todas as fraturas do 5º metatarso proximal.",
          },
          {
            title: "Luxações",
            meta: "Validação interna de 1.731 casos de luxação",
            body: "Sensibilidade de 91% e especificidade de 99% em todas as partes do corpo suportadas.",
          },
          {
            title: "Derrame articular no cotovelo",
            meta: "Validação interna de 298 casos de cotovelo",
            body: "Especificidade de 93% e sensibilidade de 93% na detecção de derrames articulares.",
          },
          {
            title: "Lipohemartrose",
            meta: "Validação interna de 365 casos de joelho",
            body: "Sensibilidade de 93% e especificidade de 98% na detecção de lipohemartrose.",
          },
        ],
      },
      {
        id: "estudo",
        title: "Estudo com leitores",
        intro:
          "Estudo multi-leitor de R. Bachmann et al., sobre a detecção de fraturas traumáticas em radiografias do esqueleto apendicular por clínicos de emergência com apoio de IA. Segundo a Radiobotics, a redução geral de fraturas não detectadas foi de 29%, e o maior ganho ocorreu nas fraturas não óbvias. A tabela traz a média de fraturas não detectadas por grupo, com o intervalo entre colchetes.",
        specs: {
          caption: "Fraturas não detectadas por grupo de leitores, sem e com o auxílio da IA (estudo multi-leitor)",
          source: "R. Bachmann et al., estudo multi-leitor, conforme o folheto do RBfracture",
          rows: [
            ["Todos os leitores", "Sem auxílio: 53,1 [26;89] · Com auxílio: 37,8 [20;60] · Redução: 29%"],
            ["Residentes em radiologia", "Sem auxílio: 31,3 [26;41] · Com auxílio: 24,7 [20;32] · Redução: 21%"],
            ["Residentes em ortopedia", "Sem auxílio: 65,3 [61;70] · Com auxílio: 42,7 [41;43] · Redução: 35%"],
            ["Estagiários de emergência", "Sem auxílio: 47,8 [42;57] · Com auxílio: 32,2 [30;39] · Redução: 33%"],
            ["Laudadores radiográficos", "Sem auxílio: 52,3 [41;74] · Com auxílio: 41,0 [31;59] · Redução: 22%"],
            ["Enfermeiros de trauma avançado", "Sem auxílio: 79,0 [69;89] · Com auxílio: 56,5 [53;60] · Redução: 29%"],
          ],
        },
      },
      {
        id: "recursos",
        title: "Recursos",
        intro: "O RBfracture integra-se aos fluxos de trabalho clínicos que o serviço já tem.",
        media: {
          src: "/media/hexai/radiobotics-quadril.webp",
          width: 842,
          height: 864,
          alt: "Radiografia de quadril com a fratura marcada pelo RBfracture",
          screen: true,
        },
        points: [
          "Ponto vermelho: mostra rapidamente os achados relacionados a trauma, para laudos mais rápidos",
          "Resumo visual do relatório, com cada tipo de achado detectado ou não detectado",
          "Apoio a pacientes pediátricos e adultos",
          "Integração local ou em nuvem: raio-X, PACS e estação de trabalho",
          SUPPORT_NOTE,
        ],
      },
      {
        id: "ficha",
        title: "Ficha do RBfracture™",
        intro: "Dados do fabricante. As instruções de uso estão disponíveis mediante solicitação.",
        specs: {
          caption: "Ficha do Radiobotics RBfracture™",
          source: "folheto do RBfracture, da Radiobotics",
          rows: [
            ["Fabricante", "Radiobotics"],
            ["Marcação CE", "Classe IIa (MDR)"],
            ["Registro Anvisa", "81464750151"],
            ["Exame", "Radiografia (raio-X) musculoesquelética"],
            ["Pacientes", "Pediátricos e adultos"],
            ["Integração", "Local ou em nuvem: raio-X, PACS e estação de trabalho"],
          ],
        },
      },
    ],
    faq: [
      {
        q: "O RBfracture faz o laudo?",
        a: "Não. É uma ferramenta de apoio. A interpretação dos exames e o laudo seguem com o médico.",
      },
      {
        q: "De onde vêm os números de sensibilidade e especificidade?",
        a: "De validações internas da Radiobotics, fabricante do software, com o número de casos de cada uma na página. O estudo multi-leitor é de R. Bachmann et al.",
      },
      {
        q: "Funciona para crianças?",
        a: "Sim. O RBfracture oferece suporte a pacientes pediátricos e adultos.",
      },
      {
        q: "A instalação é no serviço ou na nuvem?",
        a: "A integração pode ser local ou em nuvem, no fluxo raio-X, PACS e estação de trabalho.",
      },
    ],
    whatsappText: "Olá! Quero conhecer o Radiobotics RBfracture para o raio-X do meu serviço.",
    contactTitle: "Quero conhecer o RBfracture",
    contactBody: "Conte como é o raio-X do seu serviço e a equipe responde sobre o RBfracture.",
  },

  /**
   * VUNO: folheto do VUNO Med-Chest X-Ray (2026-12-11) e os módulos DeepBrain e BoneAge que a HexAI já listava.
   * Ficam de fora os números sem base informada no folheto (94-98% de exatidão, 13% e 33% no tempo de leitura,
   * mais de 80% no tempo de análise) e a imagem de outro fabricante que o folheto traz.
   */
  vuno: {
    slug: "vuno",
    title: "VUNO",
    crumb: "VUNO",
    docTitle: "VUNO, inteligência artificial para raio-X de tórax, cérebro e idade óssea",
    description:
      "VUNO, na HexAI: o VUNO Med-Chest X-Ray apoia a leitura do raio-X de tórax com 8 achados anormais, localização e pontuação, e os módulos DeepBrain e BoneAge apoiam a análise de cérebro e de idade óssea.",
    eyebrow: "HexAI · Tórax, cérebro e idade óssea",
    lead: "Inteligência artificial de apoio ao diagnóstico por imagem. O VUNO Med-Chest X-Ray sinaliza suspeitas de anormalidades no raio-X de tórax, com a localização e a pontuação de cada achado, e os módulos DeepBrain e BoneAge apoiam a análise de cérebro e de idade óssea.",
    hero: vunoHero,
    secondary: { label: "Ver os achados", href: "/solucoes/vuno#chest-x-ray" },
    sections: [
      {
        id: "chest-x-ray",
        title: "VUNO Med-Chest X-Ray",
        intro:
          "Sistema de suporte ao diagnóstico, baseado em IA, para anormalidades no raio-X de tórax. Ele detecta e sinaliza suspeitas de anormalidades torácicas indicativas de grandes doenças pulmonares e informa a localização e a pontuação de cada achado.",
        cards: [
          { title: "Nódulo/massa", meta: "Achado radiológico", body: "Sinalizado com localização e pontuação de anormalidade." },
          { title: "Pneumotórax", meta: "Achado radiológico", body: "Sinalizado com localização e pontuação de anormalidade." },
          { title: "Consolidação", meta: "Achado radiológico", body: "Sinalizado com localização e pontuação de anormalidade." },
          { title: "Tuberculose", meta: "Achado radiológico", body: "Sinalizado com localização e pontuação de anormalidade." },
          { title: "Derrame pleural", meta: "Achado radiológico", body: "Sinalizado com localização e pontuação de anormalidade." },
          { title: "Opacidade intersticial", meta: "Achado radiológico", body: "Sinalizado com localização e pontuação de anormalidade." },
          { title: "Cardiomegalia", meta: "Achado radiológico", body: "Sinalizado com localização e pontuação de anormalidade." },
          { title: "Pneumonia", meta: "Achado radiológico", body: "Sinalizado com localização e pontuação de anormalidade." },
        ],
      },
      {
        id: "recursos",
        title: "Recursos e integração",
        intro: "O resultado aparece no PACS, no fluxo de leitura que o serviço já usa.",
        media: vunoPacs,
        points: [
          "Localização do achado, pontuação da anormalidade e relatório de IA",
          "Detecção de anomalias em até 60 segundos",
          "Integração com o PACS",
          "Serviço em nuvem, sem instalação adicional de servidor, ou incorporado ao aparelho de raio-X, sem acesso à internet",
          "Segundo a VUNO, a ferramenta melhorou o desempenho de leitura de radiologistas torácicos, radiologistas gerais e residentes",
          SUPPORT_NOTE,
        ],
      },
      {
        id: "modulos",
        title: "Outros módulos VUNO",
        intro: "Módulos de apoio à análise de cérebro e de idade óssea.",
        cards: [
          { title: "DeepBrain", meta: "Cérebro", body: "Análise de volume e atrofia cerebral, como apoio na avaliação de demência e Alzheimer." },
          { title: "BoneAge", meta: "Idade óssea", body: "Avaliação automatizada da idade óssea." },
        ],
      },
      {
        id: "ficha",
        title: "Ficha do VUNO Med-Chest X-Ray",
        intro: "Dados do fabricante.",
        specs: {
          caption: "Ficha do VUNO Med-Chest X-Ray",
          source: "folheto do VUNO Med-Chest X-Ray, da VUNO",
          rows: [
            ["Fabricante", "VUNO"],
            ["Registro Anvisa", "82764710001"],
            ["Exame", "Raio-X de tórax"],
            ["Achados", "8: nódulo/massa, pneumotórax, consolidação, tuberculose, derrame pleural, opacidade intersticial, cardiomegalia e pneumonia"],
            ["Resultado", "Localização, pontuação da anormalidade e relatório de IA"],
            ["Tempo de detecção", "Até 60 segundos"],
            ["Integração", "PACS; em nuvem ou incorporado ao aparelho de raio-X"],
          ],
        },
      },
    ],
    faq: [
      {
        q: "O VUNO faz o laudo?",
        a: "Não. É uma ferramenta de apoio. A interpretação dos exames e o laudo seguem com o médico.",
      },
      {
        q: "Preciso de um servidor novo?",
        a: "Não necessariamente. O VUNO Med-Chest X-Ray funciona como serviço em nuvem, sem instalação adicional de servidor, ou incorporado ao aparelho de raio-X, sem acesso à internet.",
      },
      {
        q: "Quais achados o Chest X-ray sinaliza?",
        a: "Oito: nódulo/massa, pneumotórax, consolidação, tuberculose, derrame pleural, opacidade intersticial, cardiomegalia e pneumonia.",
      },
      {
        q: "O VUNO tem registro na Anvisa?",
        a: "O VUNO Med-Chest X-Ray tem o registro Anvisa 82764710001.",
      },
    ],
    whatsappText: "Olá! Quero conhecer a VUNO para o meu serviço de imagem.",
    contactTitle: "Quero conhecer a VUNO",
    contactBody: "Conte qual exame o seu serviço faz e a equipe indica o módulo VUNO que se aplica.",
  },
};
