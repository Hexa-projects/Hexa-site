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
