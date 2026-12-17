import type { MediaImage } from "@/data/homeMedia";
import type { PageCard } from "@/components/page/CardGrid";
import { heroCutouts, hub, rmCards } from "@/data/pages/solutions";

/**
 * Páginas de nicho (/solucoes/ortopedia e /solucoes/clinicas-de-imagem), no desenho de 2026-12-17.
 * Só fatos que já estão no site (dados da Esaote e da base comercial). Nenhum número de receita, paciente, cidade ou exame,
 * nenhum nome de cliente e nenhuma promessa de resultado: a calculadora usa só os números de quem digita.
 */
export type NicheContent = {
  slug: string;
  docTitle: string;
  description: string;
  /** Promessa do topo (h1). */
  title: string;
  lead: string;
  eyebrow: string;
  crumb: string;
  hero?: MediaImage;
  /** Nome do nicho no assunto do formulário ("Estudo de viabilidade – Ortopedia"). */
  nicheName: string;
  /** Nome do nicho no meio da frase do WhatsApp. */
  nicheText: string;
  changes: { intro: string; points: string[] };
  calc: { intro: string };
  equipment: { intro: string; cards: PageCard[] };
  services: { intro: string; points: string[] };
  faq: { q: string; a: string }[];
  contact: { title: string; body: string; whatsappText: string };
};

const serviceSteps = hub.services;

export const niches: Record<string, NicheContent> = {
  ortopedia: {
    slug: "ortopedia",
    docTitle: "Ressonância para ortopedia: o exame dentro da clínica",
    description:
      "Ressonância aberta Esaote para clínicas de ortopedia: O-scan SMART, S-scan Open e G-scan Open. Faça a conta com os seus números e receba o estudo de viabilidade.",
    title: "A ressonância dentro da clínica: o paciente faz o exame e segue o tratamento com você.",
    lead: "Para clínicas e consultórios de ortopedia que querem ter a ressonância de extremidades, articulações e coluna no mesmo lugar do atendimento.",
    eyebrow: "Ortopedia · ressonância aberta Esaote",
    crumb: "Ortopedia",
    hero: heroCutouts.gScan,
    nicheName: "Ortopedia",
    nicheText: "ortopedia",
    changes: {
      intro: "Quando o exame é feito fora, o paciente precisa ir a outro lugar e voltar com o resultado. Com a ressonância na clínica, o caminho fica mais curto.",
      points: [
        "O paciente faz o exame e segue o tratamento na mesma clínica",
        "Equipamento aberto, dedicado a extremidades, articulações e coluna",
        "Do projeto da sala à manutenção, com a mesma equipe técnica da Hexamedical",
      ],
    },
    calc: {
      intro: "Digite quantos exames a clínica pretende fazer por mês e o valor médio de cada um. A conta é sua, com os seus números.",
    },
    equipment: {
      intro: "Três sistemas abertos da Esaote para a rotina de ortopedia. Cada página traz os dados informados pelo fabricante.",
      cards: [rmCards["o-scan-smart"], rmCards["s-scan-open"], rmCards["g-scan"]],
    },
    services: {
      intro: "A Hexamedical indica o sistema, planeja a sala, instala, treina a equipe e cuida da manutenção depois.",
      points: serviceSteps,
    },
    faq: [
      {
        q: "Qual ressonância serve para ortopedia?",
        a: "O O-scan SMART é dedicado a joelho, mão, punho, pé e tornozelo. O S-scan Open atende o musculoesquelético, das extremidades à coluna. O G-scan Open examina coluna e articulações deitado ou com carga, conforme a indicação clínica.",
      },
      {
        q: "Quanto espaço a sala precisa?",
        a: "O O-scan SMART é instalado a partir de 9 m², o S-scan Open, a partir de 20 m² e o G-scan Open, a partir de 23 m², segundo a Esaote. Obra, blindagem, carga de piso e layout final são confirmados no projeto da sala, antes da compra.",
      },
      {
        q: "A Hexamedical instala e faz a manutenção?",
        a: "Sim. A equipe técnica da Hexamedical cuida do projeto da sala, da instalação, do treinamento e da manutenção, avulsa ou por contrato, com laboratório próprio de eletrônica.",
      },
      {
        q: "O que é o estudo de viabilidade?",
        a: "É uma conversa com a equipe sobre os exames que você quer fazer, o volume esperado e o espaço disponível. Custos, impostos, financiamento e operação entram nele.",
      },
    ],
    contact: {
      title: "Quero o estudo de viabilidade",
      body: "Conte quais exames você quer fazer e quanto espaço tem. A equipe prepara o estudo de viabilidade e responde pelo WhatsApp.",
      whatsappText: "Quero o estudo de viabilidade de uma ressonância para ortopedia.",
    },
  },
  "clinicas-de-imagem": {
    slug: "clinicas-de-imagem",
    docTitle: "Ressonância para clínicas de imagem: deixe de mandar exame para fora",
    description:
      "Ressonância aberta Esaote para clínicas de imagem: Magnifico Open e S-scan Open, SwiftMR para acelerar a aquisição e manutenção de diversos fabricantes. Faça a conta e receba o estudo de viabilidade.",
    title: "Ressonância aberta que cabe na sua estrutura: deixe de mandar exame para fora.",
    lead: "Para clínicas de imagem que querem ter a própria ressonância, com equipamento aberto, sem hélio e com a mesma equipe técnica do projeto à manutenção.",
    eyebrow: "Clínicas de imagem · ressonância aberta Esaote",
    crumb: "Clínicas de imagem",
    hero: heroCutouts.magnifico,
    nicheName: "Clínicas de imagem",
    nicheText: "clínica de imagem",
    changes: {
      intro: "Cada exame de ressonância que a clínica manda para outro serviço sai do seu atendimento. Ter o equipamento próprio traz esse exame de volta para casa.",
      points: [
        "Deixar de mandar exame para fora",
        "Ressonância aberta, com ímã permanente e sem hélio, para a sua estrutura",
        "SwiftMR para acelerar a aquisição, sem trocar o hardware",
      ],
    },
    calc: {
      intro: "Digite quantos exames a clínica pretende fazer por mês e o valor médio de cada um. A conta é sua, com os seus números.",
    },
    equipment: {
      intro: "Dois sistemas abertos da Esaote e o software que acelera a aquisição. Cada página traz os dados informados pelo fabricante.",
      cards: [
        rmCards["magnifico-open"],
        rmCards["s-scan-open"],
        {
          title: "SwiftMR",
          meta: "HexAI · aceleração da ressonância",
          body: "Inteligência artificial que reduz o tempo de digitalização e melhora a qualidade da imagem da ressonância magnética, sem precisar trocar o hardware.",
          href: "/solucoes/swiftmr",
        },
      ],
    },
    services: {
      intro: "Além da ressonância, a equipe cuida da manutenção de equipamentos de diversos fabricantes, avulsa ou por contrato.",
      points: [
        ...serviceSteps,
        "Manutenção de ressonância, tomografia e hemodinâmica de diversos fabricantes, avulsa ou por contrato",
      ],
    },
    faq: [
      {
        q: "Quais modelos servem para uma clínica de imagem?",
        a: "O Magnifico Open é uma ressonância aberta de corpo inteiro, com ímã permanente de 0,4 T e sem hélio, que pede cerca de 20 m² e até 3 kW. O S-scan Open atende o musculoesquelético amplo e a coluna, a partir de 20 m² e sem hélio.",
      },
      {
        q: "O que o SwiftMR faz?",
        a: "É uma inteligência artificial que reduz o tempo de digitalização e melhora a qualidade da imagem da ressonância magnética, sem precisar trocar o hardware. É compatível com todas as marcas e modelos.",
      },
      {
        q: "A Hexamedical faz manutenção de equipamentos de outras marcas?",
        a: "Sim. A equipe faz manutenção preventiva e corretiva de ressonância magnética, tomografia e hemodinâmica de diversos fabricantes, avulsa ou por contrato. Em tomografia, a equipe avalia o escopo de cada equipamento antes da proposta.",
      },
      {
        q: "O que é o estudo de viabilidade?",
        a: "É uma conversa com a equipe sobre os exames que você quer fazer, o volume esperado e o espaço disponível. Custos, impostos, financiamento e operação entram nele.",
      },
    ],
    contact: {
      title: "Quero o estudo de viabilidade",
      body: "Conte quais exames você quer fazer e quanto espaço tem. A equipe prepara o estudo de viabilidade e responde pelo WhatsApp.",
      whatsappText: "Quero o estudo de viabilidade de uma ressonância para clínica de imagem.",
    },
  },
};

export const nicheSlugs = Object.keys(niches);

/** Cartões do hub /solucoes, na seção "Por perfil de cliente". */
export const nicheCards: PageCard[] = [
  { title: "Ortopedia", meta: "Ressonância na clínica", body: "O paciente faz o exame e segue o tratamento na mesma clínica.", href: "/solucoes/ortopedia" },
  { title: "Clínicas de imagem", meta: "Ressonância aberta", body: "Deixar de mandar exame para fora, com equipamento que cabe na sua estrutura.", href: "/solucoes/clinicas-de-imagem" },
];
