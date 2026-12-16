import { vetEntryHref, currentHostname } from "@/lib/site";

export type HomeBanner = {
  id: "rm" | "raiox" | "injetora" | "careverse" | "vet" | "lab";
  title: string;
  lead: string;
  cta: string;
  href: string;
  alt: string;
};

/** Destaques do carrossel da home. O texto fica em HTML: as imagens não levam nenhuma palavra. */
export const homeBanners: HomeBanner[] = [
  {
    id: "rm",
    title: "Ressonância magnética aberta Esaote",
    lead: "Quatro sistemas abertos, das extremidades ao corpo inteiro, com projeto da sala, instalação e manutenção.",
    cta: "Conheça a linha",
    href: "/solucoes/ressonancia-magnetica",
    alt: "Ressonância Esaote Magnifico Open numa sala clara de exames (cena ilustrativa)",
  },
  {
    id: "raiox",
    title: "Radiografia digital",
    lead: "Sistemas DRGEM para a sala de raio-X, o leito e a UTI, placas DR Rayence e a linha Mindray.",
    cta: "Conheça os sistemas",
    href: "/solucoes/radiografia-digital",
    alt: "Sistema de radiografia Mindray DigiEye 350 numa sala clara de exames (cena ilustrativa)",
  },
  {
    id: "injetora",
    title: "Bombas injetoras de contraste",
    lead: "Para ressonância magnética, tomografia e hemodinâmica.",
    cta: "Conheça as injetoras",
    href: "/solucoes/bombas-injetoras",
    alt: "Bomba injetora Accutron MR numa sala clara de exames (cena ilustrativa)",
  },
  // O banner de IA destaca o Careverse, o principal produto de IA (pedido do Lucas em 2026-12-16); o texto vem da
  // descrição da página oficial (careverse.ts).
  {
    id: "careverse",
    title: "Careverse Digital Heart™",
    lead: "Inteligência artificial para apoiar a análise coronariana, da anatomia à função, com revisão médica em um fluxo integrado.",
    cta: "Conheça o Careverse",
    href: "/solucoes/careverse",
    alt: "Sala de laudo com o Careverse nos monitores: a análise Coronary CTA na tela principal e a análise de placa ao lado (cena ilustrativa)",
  },
  {
    id: "vet",
    title: "Ressonância e tomografia veterinária",
    lead: "Para clínicas, hospitais e universidades veterinárias.",
    cta: "Conheça a linha veterinária",
    href: vetEntryHref(currentHostname()),
    alt: "Ressonância veterinária WDM i_Space 1.5T-VET com um cachorro numa sala clara de exames (cena ilustrativa)",
  },
  {
    id: "lab",
    title: "Laboratório próprio de reparo",
    lead: "Quando uma bobina, placa ou fonte falha, o laboratório próprio analisa e tenta recuperar a peça.",
    cta: "Conheça o laboratório",
    href: "/servicos/reparo",
    alt: "Bobina de ressonância na bancada do laboratório de eletrônica numa sala clara de exames (cena ilustrativa)",
  },
];
