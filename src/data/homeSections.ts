import type { PageCard } from "@/components/page/CardGrid";
import { cutouts } from "@/data/pages/solutions";
import { currentHostname, vetEntryHref } from "@/lib/site";

/** Cartelas da seção "Especialidades" da home: uma por linha de produto do menu. A densitometria não tem foto própria. */
export const specialties: PageCard[] = [
  { title: "Ressonância magnética", meta: "Esaote · quatro sistemas abertos", href: "/solucoes/ressonancia-magnetica", image: cutouts.magnifico },
  { title: "Raio-X digital", meta: "DRGEM, Rayence e Mindray", href: "/solucoes/radiografia-digital", image: cutouts.digieye },
  { title: "Bombas injetoras", meta: "Medtron · Accutron", href: "/solucoes/bombas-injetoras", image: cutouts.accutron },
  { title: "Densitometria", meta: "DXA · densidade mineral óssea", href: "/solucoes/densitometria" },
  { title: "Inteligência artificial", meta: "VUNO, SwiftMR e Careverse", href: "/solucoes/hexai", image: cutouts.hexai },
  { title: "Veterinária", meta: "Esaote e WDM", href: vetEntryHref(currentHostname()), image: cutouts.ispace },
];

/** Roteador "Comece pelo seu caso" (home, depois do bloco da carreta): cada cartão leva ao destino do perfil, com um benefício sem número. */
export const caseRouterCopy = {
  title: "Comece pelo seu caso",
  intro: "Ressonância, imagem e serviço técnico com a mesma equipe, do projeto à manutenção.",
};

export type CaseRoute = { id: string; title: string; body: string; href: string };

export const caseRoutes: CaseRoute[] = [
  { id: "clinicas", title: "Clínicas de imagem", body: "Ressonância aberta para deixar de mandar exame para fora", href: "/solucoes/clinicas-de-imagem" },
  { id: "ortopedia", title: "Ortopedia", body: "Exame e tratamento na mesma clínica", href: "/solucoes/ortopedia" },
  { id: "prefeituras", title: "Prefeituras e interior", body: "A Carreta da Saúde leva a ressonância até a cidade", href: "/solucoes/unidade-movel" },
  { id: "cardiologia", title: "Cardiologia com IA", body: "Careverse para apoiar a análise coronariana", href: "/solucoes/careverse" },
  { id: "veterinaria", title: "Veterinária", body: "Ressonância e tomografia para clínicas e hospitais veterinários", href: vetEntryHref(currentHostname()) },
  { id: "manutencao", title: "Preciso de manutenção", body: "Equipe técnica em todo o Brasil e laboratório próprio", href: "/servicos/manutencao" },
];

export type PartnerBrand = { name: string; logo: string; width: number; height: number };

const logo = (name: string, file: string, width: number, height: number): PartnerBrand => ({
  name,
  logo: `/media/home/marcas/${file}`,
  width,
  height,
});

/** Marcas parceiras com o logo oficial de cada fabricante (origem em public/media/home/SOURCES.md). */
export const partnerBrands: PartnerBrand[] = [
  logo("Esaote", "esaote.svg", 172, 42),
  logo("DRGEM", "drgem.webp", 640, 224),
  logo("Rayence", "rayence.webp", 640, 137),
  logo("Mindray", "mindray.webp", 397, 99),
  logo("Medtron", "medtron.webp", 546, 215),
  logo("OsteoSys", "osteosys.webp", 176, 28),
  logo("VUNO", "vuno.svg", 820, 242),
  logo("JLK", "jlk.svg", 152, 128),
  logo("Radiobotics", "radiobotics.webp", 640, 113),
  logo("AIRS Medical (SwiftMR)", "swiftmr.svg", 102, 36),
  logo("LG", "lg.svg", 600, 275),
  logo("WDM", "wdm.svg", 325, 36),
  logo("Careverse", "careverse.webp", 640, 106),
];
