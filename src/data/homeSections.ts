import type { PageCard } from "@/components/page/CardGrid";
import { cutouts } from "@/data/pages/solutions";

/** Cartelas da seção "Especialidades" da home: uma por linha de produto do menu. A densitometria não tem foto própria. */
export const specialties: PageCard[] = [
  { title: "Ressonância magnética", meta: "Esaote · quatro sistemas abertos", href: "/solucoes/ressonancia-magnetica", image: cutouts.magnifico },
  { title: "Raio-X digital", meta: "DRGEM, Rayence e Mindray", href: "/solucoes/radiografia-digital", image: cutouts.digieye },
  { title: "Bombas injetoras", meta: "Medtron · Accutron", href: "/solucoes/bombas-injetoras", image: cutouts.accutron },
  { title: "Densitometria", meta: "DXA · densidade mineral óssea", href: "/solucoes/densitometria" },
  { title: "Inteligência artificial", meta: "VUNO, SwiftMR e Careverse", href: "/solucoes/hexai", image: cutouts.hexai },
  { title: "Veterinária", meta: "Esaote e WDM", href: "/solucoes/veterinaria", image: cutouts.ispace },
];

/** Marcas em texto, até chegarem os logos oficiais. */
export const partnerBrands: string[] = ["Esaote", "DRGEM", "Mindray", "Rayence", "Medtron", "VUNO", "SwiftMR", "WDM", "Careverse"];
