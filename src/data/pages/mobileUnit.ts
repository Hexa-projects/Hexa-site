import type { MediaImage, MediaVideo } from "@/data/homeMedia";
import type { LeadTopic } from "@/components/home/SiteLeadDialog";

/**
 * Carreta da Saúde: unidade móvel de ressonância magnética (slide, bloco da home e página /solucoes/unidade-movel).
 * Fatos: Marketing/estudio-video/carreta-saude-institucional/COPYS.md (conferidos em 2026-11-17) e resposta do Lucas
 * em 2026-12-17 (a Hexamedical monta e vende a unidade). Sem número de paciente, cidade ou exame, sem nome de cliente
 * ou local e sem promessa clínica ou de retorno (desenho de 2026-12-17).
 */
export const mobileUnitRoute = "/solucoes/unidade-movel";

const media = "/media/carreta";

export const mobileUnitImage: MediaImage = {
  src: `${media}/carreta-da-saude-2048.webp`,
  width: 2048,
  height: 1152,
  alt: "Carreta da Saúde, unidade móvel de ressonância magnética, estacionada em frente a um prédio",
};

/**
 * Vídeo institucional de 30 s. Na home só baixa no play (capa + preload="none"); no topo de /solucoes/unidade-movel toca mudo,
 * em loop, com pausa. Desde 2026-12-18 é a versão em 1080p feita por upscale com IA (o original só existe em 1024×576, comprimido).
 */
export const mobileUnitVideo: MediaVideo = {
  mp4: `${media}/carreta-da-saude-30s-1080.mp4`,
  poster: `${media}/carreta-da-saude-video-capa-1080.webp`,
  width: 1920,
  height: 1080,
  label: "Vídeo da Carreta da Saúde, a unidade móvel de ressonância magnética",
};

/** Assunto do formulário aberto pelos botões da carreta. */
export const mobileUnitTopic: LeadTopic = {
  subject: "comprar",
  title: "Carreta da Saúde",
  whatsappText: "Quero conversar sobre a Carreta da Saúde, a unidade móvel de ressonância magnética, para a minha região.",
};

/** Bloco da home, logo depois do carrossel. */
export const mobileUnitSpotlight = {
  title: "Ressonância onde não há ressonância",
  body: [
    "A Carreta da Saúde é uma unidade móvel de ressonância magnética: em vez de o paciente viajar até um centro de exames, o exame vai até a cidade.",
    "A bordo vai a Magnifico Open, da Esaote: aberta, de corpo inteiro, ímã permanente de 0,4 T e sem hélio. A Hexamedical monta e vende a unidade.",
  ],
  cta: "Levar a unidade móvel para a minha região",
  link: { label: "Ver a unidade móvel", href: mobileUnitRoute },
};

const lead = "Unidade móvel de ressonância magnética: em vez de o paciente viajar até um centro de exames, o exame vai até a cidade.";

export const mobileUnit = {
  docTitle: "Carreta da Saúde: ressonância magnética móvel",
  description:
    "Carreta da Saúde, unidade móvel de ressonância magnética com a Magnifico Open da Esaote a bordo: aberta, de corpo inteiro, 0,4 T e sem hélio. A Hexamedical monta e vende a unidade.",
  title: "Carreta da Saúde: ressonância magnética móvel",
  lead,
  eyebrow: "Unidade móvel · Magnifico Open Esaote",
  crumb: "Unidade móvel",
  /** Topo da página: o vídeo institucional, mudo e em loop (pedido do Lucas em 2026-12-17). A foto segue na home e no hub. */
  hero: mobileUnitVideo,
  cta: "Pedir proposta da unidade móvel",
  contactTitle: "Quero a unidade móvel",
  contactBody: "Conte a região e o público que a unidade vai atender. A conversa começa pela proposta da unidade móvel.",
  whatsappText: mobileUnitTopic.whatsappText,
  audience: {
    title: "Para quem é",
    intro: "Para quem precisa levar a ressonância até onde o paciente está.",
    /** `icon`: nome do ícone no mapa de MobileUnitPage. */
    items: [
      { label: "Secretarias de saúde", icon: "secretaria" },
      { label: "Prefeituras", icon: "prefeitura" },
      { label: "Consórcios de saúde", icon: "consorcio" },
      { label: "Operadores de saúde", icon: "operador" },
    ] as const,
  },
  onBoard: {
    title: "O que vai a bordo",
    intro: "A unidade reúne o equipamento, a blindagem e a sala de controle.",
    /** Fotos reais da unidade (material do vídeo institucional); origem em public/media/carreta/SOURCES.md. */
    items: [
      {
        title: "Magnifico Open, da Esaote",
        body: "Ressonância aberta, de corpo inteiro, com ímã permanente de 0,4 T e sem hélio.",
        image: { src: `${media}/a-bordo-magnifico.webp`, width: 960, height: 1200, alt: "Ressonância aberta Magnifico Open instalada na sala de exame da Carreta da Saúde, com piso de madeira e teto iluminado" },
      },
      {
        title: "Blindagem de radiofrequência retrátil",
        body: "Feita pela MRInsite para sistemas móveis.",
        image: { src: `${media}/a-bordo-blindagem.webp`, width: 960, height: 1200, alt: "Carreta da Saúde estacionada, com a blindagem metálica aberta no alto da lateral" },
      },
      {
        title: "Sala de controle",
        body: "O exame é conduzido de dentro da própria unidade, com visão da sala do equipamento.",
        image: { src: `${media}/a-bordo-controle.webp`, width: 960, height: 1200, alt: "Técnico no computador da sala de controle da carreta, ao lado do visor para a sala de exame" },
      },
    ] satisfies { title: string; body: string; image: MediaImage }[],
  },
  partners: {
    title: "Quem faz",
    intro: "A unidade é feita por quatro parceiros, cada um com o seu papel.",
    cards: [
      { title: "BrasilTruck", meta: "Estrutura", body: "Estrutura da unidade." },
      { title: "Job Dianno–Xeque-Mate", meta: "Integração e representação", body: "Integração e representação da unidade." },
      { title: "MRInsite", meta: "Blindagem", body: "Blindagem de radiofrequência retrátil." },
      { title: "Hexamedical", meta: "Tecnologia de ressonância", body: "Tecnologia de ressonância, montagem e venda da unidade, instalação e manutenção." },
    ],
  },
  how: {
    title: "Como funciona",
    intro: "Do primeiro contato à unidade em operação, nesta ordem.",
    points: [
      "Conversa e projeto: a equipe entende a sua região e define a unidade com você",
      "Montagem da unidade com os parceiros",
      "Entrega e instalação da ressonância pela equipe técnica da Hexamedical",
      "Treinamento da equipe e manutenção: a Hexamedical mantém o equipamento depois, com a mesma equipe técnica",
    ],
  },
  faq: [
    {
      q: "Que ressonância vai na carreta?",
      a: "A Magnifico Open, da Esaote: ressonância aberta, de corpo inteiro, com ímã permanente de 0,4 T e sem hélio.",
    },
    {
      q: "Quem monta a unidade?",
      a: "A Hexamedical monta e vende a unidade, com BrasilTruck (estrutura), Job Dianno–Xeque-Mate (integração e representação) e MRInsite (blindagem de radiofrequência retrátil).",
    },
    {
      q: "A Hexamedical faz a manutenção?",
      a: "Sim. A instalação e a manutenção da ressonância são feitas pela equipe técnica da Hexamedical, o mesmo serviço descrito para a linha Esaote.",
    },
    {
      q: "Para quem a unidade móvel é indicada?",
      a: "Para secretarias de saúde, prefeituras, consórcios e operadores de saúde que querem levar o exame até a cidade, em vez de o paciente viajar até um centro de exames.",
    },
  ],
};
