import type { PageCard } from "@/components/page/CardGrid";
import type { SiteConfig } from "@/components/layout/SiteContext";
import type { FooterGroup, NavItem } from "@/data/navigation";
import type { CompanyFact, TriagePath } from "@/data/home";
import { triage, whatsappHref } from "@/data/home";
import type { MediaImage } from "@/data/homeMedia";
import { contactPage } from "@/data/pages/company";
import { brochures, cutouts, heroCutouts, vetCards, vetProducts, type ProductContent, type ProductFamily } from "@/data/pages/solutions";
import { SITE_URL } from "@/data/routes";
import { VET_ORIGIN } from "@/lib/site";

/**
 * Conteúdo do site Hexamedical Vet (vet.hexamedical.com.br; fora do domínio, as mesmas páginas sob /vet).
 *
 * Fontes: folhetos Esaote da Hexamedical de 2026-12-11 (Magnifico Vet, O-scan Vet e Vet-MR Grande Elite), transcritos em
 * scratchpad/folhetos/fatos.md com os erros de digitação do original corrigidos; os sistemas WDM vêm de `vetProducts`
 * (src/data/pages/solutions.ts, fonte src/data/wdm.ts). Fatos gerais da empresa (manutenção em todo o país, laboratório)
 * são os que o site já publica nas páginas de serviços. Nada além disso.
 *
 * Os endereços saem prontos para o modo do site: `base` é "" no domínio Vet e "/vet" nos demais hosts.
 */

export type VetBase = "" | "/vet";

export const VET_NAME = "Hexamedical Vet";
const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Hexamedical Vet.";

/** Rotas do Vet, relativas à raiz do site Vet. O sitemap-vet.xml lista exatamente estas. */
export const vetRoutes: string[] = [
  "/",
  "/ressonancia-magnetica",
  "/ressonancia-magnetica/magnifico-vet",
  "/ressonancia-magnetica/o-scan-vet",
  "/ressonancia-magnetica/vet-mr-grande-elite",
  "/ressonancia-magnetica/ispace-1-5t-vet",
  "/tomografia",
  "/tomografia/turbotom-1s-vet",
  "/tomografia/turbotom-1s-lite-vet",
  "/contato",
];

export const vetRmSlugs = ["magnifico-vet", "o-scan-vet", "vet-mr-grande-elite", "ispace-1-5t-vet"] as const;
export const vetTcSlugs = ["turbotom-1s-vet", "turbotom-1s-lite-vet"] as const;

const at = (base: VetBase, path: string): string => (path === "/" ? base || "/" : `${base}${path}`);

/** Página do site principal vista do Vet: no domínio Vet é um endereço absoluto no www; sob /vet, o próprio caminho. */
const mainPage = (base: VetBase, path: string): string => (base === "" ? `${SITE_URL}${path}` : path);

const image = (file: string, width: number, height: number, alt: string): MediaImage => ({ src: `/media/vet/${file}.webp`, width, height, alt });

export const vetMedia = {
  heroDog: image("grande-elite-cao", 976, 931, "Cão sentado ao lado da ressonância veterinária Esaote Vet-MR Grande Elite"),
  magnificoMain: image("magnifico-vet-main", 1072, 795, "Ressonância veterinária Esaote Magnifico Vet"),
  magnificoUso: image("magnifico-vet-uso", 1400, 934, "Profissional posiciona um animal na mesa da ressonância veterinária Esaote Magnifico Vet"),
  oscanMain: image("oscan-vet-main", 635, 976, "Ressonância veterinária Esaote O-scan Vet"),
  oscanMesa: image("oscan-vet-mesa", 1340, 1475, "Ressonância veterinária Esaote O-scan Vet com a mesa opcional"),
  oscanCavalo: image("oscan-vet-cavalo", 950, 969, "Cavalo, um dos pacientes atendidos pelo O-scan Vet"),
  grandeMain: image("grande-elite-main", 1400, 1108, "Ressonância veterinária Esaote Vet-MR Grande Elite, vista frontal"),
  grandeMesa: image("grande-elite-mesa", 1400, 1117, "Ressonância veterinária Esaote Vet-MR Grande Elite com a mesa estendida"),
};

/* ---------- Modelos Esaote (folhetos de 2026-12-11) ---------- */

type EsaoteModel = Omit<ProductContent, "family" | "related" | "kind" | "brochure"> & { brochureKey: keyof typeof brochures };

const esaoteModels: Record<string, EsaoteModel> = {
  "magnifico-vet": {
    slug: "magnifico-vet",
    brochureKey: "magnifico-vet",
    name: "Magnifico Vet",
    line: "Esaote · Ressonância magnética veterinária de 0,4 T",
    description:
      "Magnifico Vet, ressonância magnética Esaote dedicada à veterinária: 0,4 T, magneto permanente sem hélio, mesa aberta com FOV de 38 cm e instalação em até 20 m².",
    hero: vetMedia.magnificoMain,
    lead: "Ressonância magnética dedicada à veterinária, com magneto permanente de 0,4 T, para exames de crânio, coluna e membros. Instala-se em até 20 m², com alimentação monofásica.",
    facts: [
      { value: "0,4 T", label: "campo magnético" },
      { value: "Até 20 m²", label: "área de instalação" },
      { value: "Até 3 kVA", label: "consumo, monofásica" },
      { value: "Sem hélio", label: "magneto permanente" },
    ],
    fit: {
      title: "Onde o Magnifico Vet faz sentido",
      intro:
        "Em centros de pesquisa, clínicas e hospitais veterinários exigentes, que buscam diagnósticos detalhados e diversificados, de crânio, coluna e membros.",
      media: vetMedia.magnificoUso,
    },
    points: [
      "Interface para veterinários, com protocolos de digitalização específicos para veterinária",
      "Magneto permanente: não vai hélio",
      "Sistema MAR: aplicação especial de redução de artefatos metálicos, por causa de microchips",
      "Mesa ampla e aberta, com FOV de 38 cm, que facilita o manuseio dos animais",
      "Ampla seleção de bobinas dedicadas",
      "Instalação em um espaço de até 20 m², com consumo de até 3 kVA, monofásica",
      "Exames de neurocrânio, esplancnocrânio e coluna (cervical, cérvico-torácica, toracolombar e lombossacral)",
      "Exames de membros: carpo, cotovelo, punho, quadril, jarrete, casco, metacarpo, pata, ombro e joelho",
    ],
    specs: [
      ["Fabricante", "Esaote"],
      ["Campo magnético", "0,4 T"],
      ["Magneto", "permanente, não vai hélio"],
      ["FOV da mesa", "38 cm"],
      ["Área de instalação", "até 20 m²"],
      ["Consumo de energia", "até 3 kVA, monofásica"],
      ["Bobinas", "ampla seleção de bobinas dedicadas"],
      ["Redução de artefatos", "sistema MAR, para metal e microchips"],
    ],
    specSource: "Folheto Esaote Magnifico Vet, Hexamedical, 2026-12-11",
    faq: [
      {
        q: "O Magnifico Vet usa hélio?",
        a: "Não. O magneto é permanente e o sistema funciona sem hélio.",
      },
      {
        q: "Quanto espaço o Magnifico Vet precisa?",
        a: "Cabe num espaço de até 20 m², com consumo de até 3 kVA, em rede monofásica. Layout e rede elétrica são confirmados no projeto da sala.",
      },
      {
        q: "Que exames ele faz?",
        a: "Neurocrânio, esplancnocrânio, coluna cervical, cérvico-torácica, toracolombar e lombossacral, e membros, como carpo, cotovelo, punho, quadril, jarrete, casco, metacarpo, pata, ombro e joelho.",
      },
      {
        q: "O que é o sistema MAR?",
        a: "É uma aplicação especial de redução de artefatos metálicos, útil por causa de microchips.",
      },
    ],
    whatsappText: "Olá! Quero saber mais sobre o Magnifico Vet.",
  },
  "o-scan-vet": {
    slug: "o-scan-vet",
    brochureKey: "o-scan-vet",
    name: "O-scan Vet",
    line: "Esaote · Ressonância magnética veterinária de 0,31 T",
    description:
      "O-scan Vet, ressonância magnética Esaote de 0,31 T para membros de cavalos e para extremidades, coluna e cabeça de pequenos animais e animais exóticos, com mesa opcional.",
    hero: vetMedia.oscanMesa,
    lead: "Ressonância magnética compacta, de 0,31 T, que produz imagens dos membros de cavalos e das extremidades, da coluna e da cabeça de pequenos animais e animais exóticos.",
    facts: [
      { value: "0,31 T", label: "campo magnético" },
      { value: "Equinos", label: "carpo, boleto e casco" },
      { value: "Pequenos animais", label: "cabeça, coluna, membros" },
      { value: "Mesa", label: "opcional" },
    ],
    fit: {
      title: "Onde o O-scan Vet faz sentido",
      intro: "Em serviços que atendem cavalos e pequenos animais e querem um sistema dedicado a membros, coluna e cabeça, com mesa opcional para o manuseio do paciente.",
      media: vetMedia.oscanCavalo,
    },
    points: [
      "Para equinos, membros: carpo, boleto e casco",
      "Para animais de pequeno porte, neurocrânio e esplancnocrânio",
      "Coluna: cervical, cérvico-torácica, toracolombar e lombossacral",
      "Membros de pequenos animais: carpo, cotovelo, boleto, quadril, pata, ombro e joelho",
      "Imagens transversais, sagitais, coronais e oblíquas",
      "Também atende animais exóticos",
      "Mesa opcional",
    ],
    specs: [
      ["Fabricante", "Esaote"],
      ["Campo magnético", "0,31 T"],
      ["Imagens", "transversais, sagitais, coronais e oblíquas"],
      ["Equinos", "membros: carpo, jarrete, casco, metacarpo e boleto"],
      ["Pequenos animais", "extremidades (joelho, jarrete, carpo, cotovelo, pata, quadril e ombro), coluna vertebral e cabeça"],
      ["Animais exóticos", "atendidos"],
      ["Mesa", "opcional"],
    ],
    specSource: "Folheto Esaote O-scan Vet, Hexamedical, 2026-12-11",
    faq: [
      {
        q: "O O-scan Vet examina cavalos?",
        a: "Sim, os membros: carpo, jarrete, casco, metacarpo e boleto, com imagens transversais, sagitais, coronais e oblíquas.",
      },
      {
        q: "E os pequenos animais?",
        a: "Extremidades (joelho, jarrete, carpo, cotovelo, pata, quadril e ombro), coluna vertebral e anatomias da cabeça, além de animais exóticos.",
      },
      {
        q: "A mesa vem com o equipamento?",
        a: "A mesa é opcional. A configuração de cada projeto é definida com a equipe da Hexamedical.",
      },
      {
        q: "Quais são os dados de instalação?",
        a: "O O-scan Vet tem campo de 0,31 T. Área, rede elétrica e layout são definidos no projeto da sala, com a equipe da Hexamedical.",
      },
    ],
    whatsappText: "Olá! Quero saber mais sobre o O-scan Vet.",
  },
  "vet-mr-grande-elite": {
    slug: "vet-mr-grande-elite",
    brochureKey: "vet-mr-grande-elite",
    name: "Vet-MR Grande Elite",
    line: "Esaote · Ressonância magnética veterinária de 0,25 T",
    description:
      "Vet-MR Grande Elite, ressonância magnética Esaote de 0,25 T dedicada à veterinária de pequeno e médio porte: instalação em até 15 m², monofásica de até 2 kW e 8 bobinas multicanal.",
    hero: vetMedia.grandeMain,
    lead: "Ressonância magnética de 0,25 T, dedicada à veterinária de pequeno e médio porte, para crânio e encéfalo, medula espinhal e musculoesquelético. Instala-se em até 15 m².",
    facts: [
      { value: "0,25 T", label: "campo magnético" },
      { value: "Até 15 m²", label: "área de instalação" },
      { value: "Até 2 kW", label: "consumo, monofásico" },
      { value: "8 bobinas", label: "multicanal" },
    ],
    fit: {
      title: "Onde o Vet-MR Grande Elite faz sentido",
      intro:
        "Em serviços que atendem pequenos e médios animais: é a ressonância da linha com a mais alta entrega, numa condição econômica pensada para viabilizar o negócio.",
      media: vetMedia.grandeMesa,
    },
    points: [
      "Linha Esaote Vet, desenvolvida para a veterinária de pequeno e médio porte, do design aos protocolos",
      "Atende crânio e encéfalo, medula espinhal e as partes musculoesqueléticas",
      "Instalação em um espaço de até 15 m²",
      "Sistema monofásico, com consumo de energia de até 2 kW",
      "Mesa projetada para acessibilidade e manuseio do paciente",
      "Protocolos veterinários específicos e recursos completos de DICOM",
      "Conjunto de 8 bobinas multicanal",
      "Projeto de site planning personalizado e exclusivo",
    ],
    specs: [
      ["Fabricante", "Esaote"],
      ["Campo magnético", "0,25 T"],
      ["Porte dos pacientes", "pequeno e médio"],
      ["Área de instalação", "até 15 m²"],
      ["Alimentação e consumo", "monofásico, até 2 kW"],
      ["Bobinas", "conjunto de 8 bobinas multicanal"],
      ["Protocolos e imagem", "protocolos veterinários específicos, recursos completos de DICOM"],
      ["Planta de referência", "sala de 3,8 m x 3,8 m, com mesa e magneto"],
    ],
    specSource: "Folheto Esaote Vet-MR Grande Elite, Hexamedical, 2026-12-11",
    faq: [
      {
        q: "Para que porte de animal o Vet-MR Grande Elite serve?",
        a: "Para a veterinária de pequeno e médio porte. A Esaote o descreve como a ressonância da linha Esaote Vet dedicada a esse público, do design aos protocolos.",
      },
      {
        q: "Quanto espaço ele precisa?",
        a: "Pode ser instalado em um espaço de até 15 m², com sistema monofásico e consumo de até 2 kW. O projeto de site planning é personalizado e exclusivo.",
      },
      {
        q: "Que regiões ele examina?",
        a: "Crânio e encéfalo, medula espinhal e as partes musculoesqueléticas.",
      },
      {
        q: "Quantas bobinas acompanham o sistema?",
        a: "Um conjunto de 8 bobinas multicanal.",
      },
    ],
    whatsappText: "Olá! Quero saber mais sobre o Vet-MR Grande Elite.",
  },
};

/* ---------- Montagem por modo do site ---------- */

const prefixCard = (base: VetBase, card: PageCard): PageCard => ({ ...card, href: card.href ? at(base, card.href) : card.href });

export type VetPages = {
  at: (path: string) => string;
  /** Cards da página de ressonância: 3 Esaote, com ver detalhes e folheto, e o i_Space. */
  rmCards: PageCard[];
  tcCards: PageCard[];
  /** Todas as páginas de modelo, por slug. */
  products: Record<string, ProductContent>;
  /** Triagem de contato do Vet: o primeiro caminho leva às ressonâncias; manutenção e reparo, às páginas do site principal. */
  contactPaths: (first: { title: string; whatsappText: string; href?: string; linkLabel?: string }) => TriagePath[];
  mainPage: (path: string) => string;
};

export function vetPages(base: VetBase): VetPages {
  const rmFamily: ProductFamily = {
    label: "Ressonância Magnética",
    href: at(base, "/ressonancia-magnetica"),
    compare: { label: "Ver as ressonâncias", href: at(base, "/ressonancia-magnetica") },
    relatedId: "outras-ressonancias",
    relatedTitle: "Outras ressonâncias",
    relatedIntro: "Três sistemas Esaote dedicados à veterinária e o i_Space 1.5T-VET, de alto campo, da WDM.",
    relatedLink: "Ver as ressonâncias",
    contactLink: "Ver as ressonâncias",
    cards: {},
  };
  const tcFamily: ProductFamily = {
    label: "Tomografia",
    href: at(base, "/tomografia"),
    compare: { label: "Ver a tomografia", href: at(base, "/tomografia") },
    relatedId: "outro-tomografo",
    relatedTitle: "O outro TurboTom",
    relatedIntro: "A tomografia veterinária da WDM tem duas versões do TurboTom 1S.",
    relatedLink: "Ver a tomografia",
    contactLink: "Ver a tomografia",
    cards: {},
  };

  const wdmCards = Object.fromEntries(Object.entries(vetCards).map(([slug, card]) => [slug, prefixCard(base, card)]));
  const ispaceCard: PageCard = { ...wdmCards["ispace-1-5t-vet"], meta: "WDM · Alto campo 1,5 T", actions: [{ label: "Ver detalhes", href: at(base, "/ressonancia-magnetica/ispace-1-5t-vet") }] };

  const esaoteCard = (slug: string, meta: string, body: string, cardImage: MediaImage): PageCard => {
    const model = esaoteModels[slug];
    const brochure = brochures[model.brochureKey];
    const href = at(base, `/ressonancia-magnetica/${slug}`);
    return {
      title: model.name,
      meta,
      body,
      href,
      image: cardImage,
      actions: [
        { label: "Ver detalhes", href },
        { label: `Baixar folheto (PDF, ${brochure.sizeLabel})`, href: brochure.href, download: true },
      ],
    };
  };

  const esaoteCards: Record<string, PageCard> = {
    "magnifico-vet": esaoteCard(
      "magnifico-vet",
      "Esaote · 0,4 T",
      "Magneto permanente, sem hélio, com mesa aberta e instalação em até 20 m².",
      vetMedia.magnificoMain,
    ),
    "o-scan-vet": esaoteCard(
      "o-scan-vet",
      "Esaote · 0,31 T",
      "Membros de cavalos e extremidades, coluna e cabeça de pequenos animais e exóticos.",
      vetMedia.oscanMain,
    ),
    "vet-mr-grande-elite": esaoteCard(
      "vet-mr-grande-elite",
      "Esaote · 0,25 T",
      "Dedicada à veterinária de pequeno e médio porte, em até 15 m², com 8 bobinas multicanal.",
      vetMedia.grandeMain,
    ),
  };

  const rmCards = [esaoteCards["magnifico-vet"], esaoteCards["o-scan-vet"], esaoteCards["vet-mr-grande-elite"], ispaceCard];
  const tcCards = [wdmCards["turbotom-1s-vet"], wdmCards["turbotom-1s-lite-vet"]];
  rmFamily.cards = Object.fromEntries([...Object.entries(esaoteCards), ["ispace-1-5t-vet", ispaceCard]]);
  tcFamily.cards = Object.fromEntries(tcCards.map((card, index) => [vetTcSlugs[index], card]));

  const esaoteRelated = (slug: string): string[] => [...Object.keys(esaoteCards).filter((other) => other !== slug), "ispace-1-5t-vet"];

  const products: Record<string, ProductContent> = {};
  for (const [slug, { brochureKey, ...model }] of Object.entries(esaoteModels)) {
    products[slug] = {
      ...model,
      kind: "ressonância magnética veterinária Esaote",
      family: rmFamily,
      brochure: brochures[brochureKey],
      related: esaoteRelated(slug),
    };
  }
  products["ispace-1-5t-vet"] = {
    ...vetProducts["ispace-1-5t-vet"],
    family: rmFamily,
    related: Object.keys(esaoteCards),
  };
  products["turbotom-1s-vet"] = { ...vetProducts["turbotom-1s-vet"], family: tcFamily, related: ["turbotom-1s-lite-vet"] };
  products["turbotom-1s-lite-vet"] = { ...vetProducts["turbotom-1s-lite-vet"], family: tcFamily, related: ["turbotom-1s-vet"] };

  const [buy, maintain, repair] = triage;
  const contactPaths: VetPages["contactPaths"] = (first) => [
    { ...buy, title: first.title, whatsappText: first.whatsappText, href: first.href ?? at(base, "/ressonancia-magnetica"), linkLabel: first.linkLabel ?? "Ver as ressonâncias" },
    { ...maintain, href: mainPage(base, maintain.href) },
    { ...repair, href: mainPage(base, repair.href) },
  ];

  return { at: (path) => at(base, path), rmCards, tcCards, products, contactPaths, mainPage: (path) => mainPage(base, path) };
}

/* ---------- Site (cabeçalho, rodapé, canônico) ---------- */

export function vetSite(base: VetBase): SiteConfig {
  const pages = vetPages(base);
  const thumb = (card: PageCard): NavItem => ({ label: card.title, href: card.href ?? "/", description: card.meta, image: card.image?.src });
  const rmThumbs: Record<string, MediaImage> = {
    "magnifico-vet": vetMedia.magnificoMain,
    "o-scan-vet": vetMedia.oscanMain,
    "vet-mr-grande-elite": vetMedia.grandeMain,
    "ispace-1-5t-vet": cutouts.ispace,
  };
  const rmNav = pages.rmCards.map((card, index) => ({ ...thumb(card), image: rmThumbs[vetRmSlugs[index]].src }));
  const tcNav = pages.tcCards.map(thumb);

  // Linha humana: no domínio Vet é o site principal; sob /vet, a raiz do próprio app.
  const human = base === "" ? `${SITE_URL}/` : "/";
  const navigation: NavItem[] = [
    { label: "Ressonância Magnética", href: at(base, "/ressonancia-magnetica"), children: rmNav },
    { label: "Tomografia", href: at(base, "/tomografia"), children: tcNav },
    { label: "Contato", href: at(base, "/contato") },
    { label: "Linha humana", href: human, external: base === "", variant: "button" },
  ];

  const mainLink = (label: string, path: string): NavItem => ({ label, href: mainPage(base, path), external: base === "" });
  const footerNav: FooterGroup[] = [
    { label: "Ressonância Magnética", links: rmNav.map(({ label, href }) => ({ label, href })) },
    { label: "Tomografia", links: tcNav.map(({ label, href }) => ({ label, href })) },
    {
      label: "Hexamedical",
      links: [
        { label: "Linha humana", href: human, external: base === "" },
        mainLink("Sobre nós", "/empresa"),
        mainLink("Política de Privacidade", "/politica-de-privacidade"),
        mainLink("Termos", "/termos"),
      ],
    },
  ];

  return {
    id: "vet",
    basePath: base,
    canonicalOrigin: VET_ORIGIN,
    brand: { label: VET_NAME, tag: "Vet" },
    navigation,
    footerNav,
    contactHref: at(base, "/contato"),
    legalLinks: [mainLink("Política de Privacidade", "/politica-de-privacidade"), mainLink("Termos de Uso", "/termos")],
    whatsappMessage: WHATSAPP_MESSAGE,
  };
}

/* ---------- Páginas ---------- */

export const vetHome = (base: VetBase) => {
  const pages = vetPages(base);
  return {
    docTitle: "Ressonância e tomografia veterinária",
    description:
      "Ressonância magnética Esaote e WDM e tomografia WDM para clínicas, hospitais e universidades veterinárias, com instalação e manutenção pela Hexamedical.",
    eyebrow: "Esaote e WDM · Diagnóstico por imagem veterinário",
    title: "Ressonância e tomografia para a medicina veterinária",
    lead: "Ressonância magnética Esaote e WDM e tomografia WDM para clínicas, hospitais e universidades veterinárias, com instalação e manutenção pela Hexamedical.",
    hero: vetMedia.heroDog,
    fields: {
      title: "Três campos magnéticos Esaote",
      intro: "Os três sistemas Esaote dedicados à veterinária, pelo campo magnético de cada um.",
      items: [
        { value: "0,4 T", label: "Magnifico Vet" },
        { value: "0,31 T", label: "O-scan Vet" },
        { value: "0,25 T", label: "Vet-MR Grande Elite" },
      ] satisfies CompanyFact[],
    },
    rm: {
      title: "Ressonância Magnética",
      intro: "Três sistemas Esaote dedicados à veterinária e o i_Space 1.5T-VET, de alto campo, da WDM.",
      cards: pages.rmCards,
    },
    patients: {
      title: "Para cada paciente",
      intro: "Do gato ao cavalo: o que cada sistema examina.",
      cards: [
        {
          title: "Pequenos animais",
          meta: "O-scan Vet, Magnifico Vet e Vet-MR Grande Elite",
          body: "Neurocrânio e esplancnocrânio, coluna, extremidades e membros. O Vet-MR Grande Elite é dedicado à veterinária de pequeno e médio porte, para crânio e encéfalo, medula espinhal e musculoesquelético.",
          href: pages.at("/ressonancia-magnetica"),
        },
        {
          title: "Equinos",
          meta: "O-scan Vet",
          body: "Imagens transversais, sagitais, coronais e oblíquas dos membros de cavalos: carpo, jarrete, casco, metacarpo e boleto.",
          href: pages.at("/ressonancia-magnetica/o-scan-vet"),
        },
        {
          title: "Animais exóticos",
          meta: "O-scan Vet",
          body: "O O-scan Vet atende também animais exóticos, com exames das anatomias da cabeça e da coluna vertebral.",
          href: pages.at("/ressonancia-magnetica/o-scan-vet"),
        },
      ] satisfies PageCard[],
    },
    tc: {
      title: "Tomografia",
      intro: "Dois sistemas TurboTom 1S da WDM para a tomografia computadorizada veterinária.",
      cards: pages.tcCards,
    },
    install: {
      title: "Instalação e manutenção",
      intro: "Como é a instalação e o que a Hexamedical faz depois da compra.",
      media: vetMedia.magnificoUso,
      points: [
        "Magnifico Vet: instalação em até 20 m², consumo de até 3 kVA, monofásica, com magneto permanente que não vai hélio",
        "Vet-MR Grande Elite: instalação em até 15 m², sistema monofásico de até 2 kW, com projeto de site planning personalizado",
        "Manutenção em todo o território nacional, avulsa ou por contrato, com ou sem peças",
        "Laboratório de eletrônica para bobinas, fontes, placas e periféricos",
      ],
    },
    faq: [
      {
        q: "Qual ressonância não usa hélio?",
        a: "O Magnifico Vet tem magneto permanente e funciona sem hélio. Para os demais sistemas, o requisito é confirmado no projeto da sala.",
      },
      {
        q: "Quanto espaço eu preciso?",
        a: "O Magnifico Vet pode ser instalado em até 20 m² e o Vet-MR Grande Elite, em até 15 m². Layout e rede elétrica são confirmados no projeto da sala.",
      },
      {
        q: "Qual sistema atende cavalos?",
        a: "O O-scan Vet produz imagens dos membros de cavalos, como carpo, jarrete, casco, metacarpo e boleto.",
      },
      {
        q: "Com quem eu falo sobre o i_Space e os TurboTom?",
        a: "Com a equipe da Hexamedical, pelo WhatsApp ou por e-mail, como para os sistemas Esaote.",
      },
      {
        q: "A Hexamedical faz a manutenção dos equipamentos veterinários?",
        a: "Sim. Fazemos manutenção em todo o território nacional, avulsa ou por contrato, com ou sem peças, e temos laboratório de eletrônica para bobinas, fontes, placas e periféricos.",
      },
    ],
    whatsappText: WHATSAPP_MESSAGE,
    contactTitle: "Quero um equipamento veterinário",
  };
};

export const vetRmPage = (base: VetBase) => {
  const pages = vetPages(base);
  return {
    docTitle: "Ressonância magnética veterinária",
    description:
      "Magnifico Vet, O-scan Vet e Vet-MR Grande Elite, da Esaote, e i_Space 1.5T-VET, da WDM: ressonância magnética veterinária, com folheto em PDF e contato pela Hexamedical.",
    eyebrow: "Esaote e WDM · Ressonância magnética veterinária",
    title: "Ressonância magnética veterinária",
    lead: "Três sistemas Esaote dedicados à veterinária, de 0,25 T a 0,4 T, e o i_Space 1.5T-VET, de alto campo, da WDM.",
    hero: vetMedia.magnificoUso,
    cards: pages.rmCards,
    choose: {
      title: "Como escolher",
      intro: "Cada sistema parte de um perfil de paciente e de uma sala. A equipe da Hexamedical ajuda a escolher.",
      points: [
        "Magnifico Vet (0,4 T): crânio, coluna e membros, com mesa ampla e aberta e instalação em até 20 m²",
        "O-scan Vet (0,31 T): membros de cavalos e extremidades, coluna e cabeça de pequenos animais e exóticos",
        "Vet-MR Grande Elite (0,25 T): veterinária de pequeno e médio porte, em até 15 m²",
        "i_Space 1.5T-VET (1,5 T, WDM): alto campo, para estudos de crânio, abdômen e musculoesquelético",
      ],
    },
    faq: [
      {
        q: "Qual ressonância não usa hélio?",
        a: "O Magnifico Vet tem magneto permanente e funciona sem hélio. Para os demais sistemas, o requisito é confirmado no projeto da sala.",
      },
      {
        q: "Qual é a diferença entre os campos de 0,25 T, 0,31 T e 0,4 T?",
        a: "São os campos dos três sistemas Esaote: Vet-MR Grande Elite (0,25 T), O-scan Vet (0,31 T) e Magnifico Vet (0,4 T). A escolha parte dos pacientes e dos exames que o serviço quer fazer.",
      },
      {
        q: "Onde baixo os folhetos?",
        a: "Em cada card dos sistemas Esaote e no topo da página de cada modelo, em PDF.",
      },
      {
        q: "O i_Space tem folheto?",
        a: "O i_Space 1.5T-VET é da WDM. A página dele traz os dados técnicos, e o material completo vem com a equipe.",
      },
    ],
    whatsappText: "Olá! Quero ajuda para escolher uma ressonância veterinária.",
    contactTitle: "Quero escolher uma ressonância veterinária",
  };
};

export const vetTcPage = (base: VetBase) => {
  const pages = vetPages(base);
  const first = vetProducts["turbotom-1s-vet"];
  return {
    docTitle: "Tomografia veterinária",
    description:
      "TurboTom 1S-VET e TurboTom 1S LITE VET, da WDM: tomografia computadorizada veterinária, com contato, instalação e manutenção pela Hexamedical.",
    eyebrow: "WDM · Tomografia computadorizada veterinária",
    title: "Tomografia veterinária",
    lead: "Dois sistemas TurboTom 1S da WDM para a tomografia veterinária. O projeto parte do perfil de exames, do espaço e da equipe que vai operar o sistema.",
    hero: heroCutouts.turbotom,
    cards: pages.tcCards,
    facts: {
      title: "Em números",
      intro: "Dados do folder da WDM para o TurboTom 1S-VET. No 1S LITE VET a configuração técnica é definida por projeto, junto com a proposta.",
      items: first.facts,
    },
    faq: [
      vetProducts["turbotom-1s-lite-vet"].faq[1],
      {
        q: "Com quem eu falo sobre a tomografia?",
        a: "Com a equipe da Hexamedical, pelo WhatsApp ou por e-mail. A conversa começa pelo perfil de exames, pelo espaço e pela equipe que vai operar o sistema.",
      },
      first.faq[1],
    ],
    whatsappText: "Olá! Quero conhecer a tomografia veterinária da Hexamedical Vet.",
    contactTitle: "Quero conhecer a tomografia veterinária",
  };
};

export const vetContact = (base: VetBase) => {
  const pages = vetPages(base);
  return {
    docTitle: "Contato",
    description: "Fale com a equipe da Hexamedical Vet por mensagem no WhatsApp ou por e-mail, de segunda a sexta.",
    title: "Contato",
    lead: "Fale com a equipe da Hexamedical Vet por mensagem no WhatsApp ou por e-mail, de segunda a sexta.",
    triageTitle: "Escolha o assunto",
    paths: pages.contactPaths({
      title: "Quero um equipamento veterinário",
      whatsappText: "Olá! Vim pelo site da Hexamedical Vet e quero conversar sobre um equipamento veterinário.",
    }),
    channelsTitle: contactPage.channelsTitle,
    channelsIntro: contactPage.channelsIntro,
    // O WhatsApp direto do Vet abre com a mensagem do Vet; os demais canais são os do site principal.
    channels: contactPage.channels.map((channel) =>
      channel.label === "WhatsApp" && channel.action ? { ...channel, action: { ...channel.action, href: whatsappHref(WHATSAPP_MESSAGE) } } : channel,
    ),
  };
};

/* ---------- Busca (menu) ---------- */

export type VetSearchEntry = { group: "Equipamentos" | "Páginas"; title: string; meta: string; href: string; image?: MediaImage; text: string };

/** Entradas da busca do menu no site Vet: os sete modelos e as três páginas. O índice do site principal não vale aqui. */
export const vetSearchEntries = (base: VetBase): VetSearchEntry[] => {
  const pages = vetPages(base);
  const models: VetSearchEntry[] = Object.values(pages.products).map((product) => ({
    group: "Equipamentos",
    title: product.name,
    meta: product.line,
    href: at(base, `${(vetTcSlugs as readonly string[]).includes(product.slug) ? "/tomografia" : "/ressonancia-magnetica"}/${product.slug}`),
    image: product.hero,
    text: `${product.name} ${product.line} ${product.kind} ${product.lead}`,
  }));
  const sections: VetSearchEntry[] = [
    { group: "Páginas", title: "Ressonância magnética veterinária", meta: "Hexamedical Vet", href: at(base, "/ressonancia-magnetica"), text: "ressonância magnética veterinária esaote wdm folheto" },
    { group: "Páginas", title: "Tomografia veterinária", meta: "Hexamedical Vet", href: at(base, "/tomografia"), text: "tomografia computadorizada veterinária turbotom wdm" },
    { group: "Páginas", title: "Contato", meta: "Hexamedical Vet", href: at(base, "/contato"), text: "contato whatsapp mensagem e-mail" },
  ];
  return [...models, ...sections];
};
