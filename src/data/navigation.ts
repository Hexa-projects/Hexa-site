import { rmCards } from "@/data/pages/solutions";
import { vetEntryHref } from "@/lib/site";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
  /** Miniatura mostrada antes do texto no painel aberto. */
  image?: string;
  /** Leva para outro site (ou outro domínio): vira <a href>, não <Link>. */
  external?: boolean;
  /** `button`: item sem lista, desenhado como botão de contorno. */
  variant?: "button";
}

export type FooterGroup = { label: string; links: NavItem[] };

const services: NavItem = {
  label: "Serviços",
  href: "/servicos",
  children: [
    { label: "Manutenção", href: "/servicos/manutencao" },
    { label: "Contratos de manutenção", href: "/servicos/contratos" },
    { label: "Instalação e desinstalação", href: "/servicos/instalacao" },
    { label: "Reparo e laboratório", href: "/servicos/reparo" },
  ],
};

const company: NavItem = {
  label: "A Hexamedical",
  href: "/empresa",
  children: [
    { label: "Sobre nós", href: "/empresa" },
    { label: "Blog", href: "/blog" },
    { label: "Contato", href: "/contato" },
  ],
};

const rm = (slug: string, label: string, description: string): NavItem => ({
  label,
  href: rmCards[slug].href,
  description,
  image: rmCards[slug].image?.src,
});

const resonance: NavItem = {
  label: "Ressonância Magnética",
  href: "/solucoes/ressonancia-magnetica",
  children: [
    rm("o-scan-smart", "O-scan SMART", "Membros superiores e inferiores"),
    rm("s-scan-open", "S-scan Open", "Musculoesquelética e coluna"),
    rm("g-scan", "G-scan Open", "Inclinável, com e sem carga"),
    rm("magnifico-open", "Magnifico Open", "Corpo inteiro"),
    { label: "Unidade móvel (Carreta da Saúde)", href: "/solucoes/unidade-movel", description: "Ressonância que vai até a cidade", image: "/media/carreta/carreta-da-saude-thumb.webp" },
  ],
};

const hexai: NavItem = {
  label: "HexAI",
  href: "/solucoes/hexai",
  children: [
    { label: "Careverse", href: "/solucoes/careverse", description: "Análise coronariana" },
    { label: "SwiftMR", href: "/solucoes/swiftmr", description: "Ressonância mais rápida" },
    { label: "JLK", href: "/solucoes/jlk", description: "Mamografia" },
    { label: "Radiobotics", href: "/solucoes/radiobotics", description: "Fraturas em raio-X" },
    { label: "VUNO", href: "/solucoes/vuno", description: "Tórax, cérebro e idade óssea" },
  ],
};

/** Menu do site principal. O botão da Linha Veterinária depende do host (domínio Vet na produção, /vet no resto). */
export const mainNavigation = (hostname: string): NavItem[] => [
  company,
  resonance,
  hexai,
  // Ouvidoria como entrada própria do header, sem lista (pedido do Lucas em 2026-12-16).
  { label: "Ouvidoria", href: "/ouvidoria" },
  { label: "Linha Veterinária", href: vetEntryHref(hostname), external: true, variant: "button" },
];

export const mainFooterNav = (hostname: string): FooterGroup[] => {
  const solutions: NavItem[] = [
    { label: "Ressonância magnética", href: "/solucoes/ressonancia-magnetica" },
    { label: "Raio-X digital", href: "/solucoes/radiografia-digital" },
    { label: "Bombas injetoras", href: "/solucoes/bombas-injetoras" },
    { label: "Densitometria", href: "/solucoes/densitometria" },
    { label: "HexAI", href: "/solucoes/hexai" },
    { label: "Careverse", href: "/solucoes/careverse" },
    { label: "Linha veterinária", href: vetEntryHref(hostname), external: true },
    { label: "Todas as soluções", href: "/solucoes" },
  ];
  return [
    { label: "Soluções", links: solutions },
    { label: "Serviços", links: services.children ?? [] },
    {
      label: "A Hexamedical",
      links: [
        { label: "Sobre nós", href: "/empresa" },
        { label: "Blog", href: "/blog" },
        { label: "Ouvidoria", href: "/ouvidoria" },
        { label: "Contato", href: "/contato" },
      ],
    },
  ];
};

/** Menu e rodapé do site principal sem host (links locais): usado onde não há contexto de site, como o índice de busca. */
export const navigation: NavItem[] = mainNavigation("");
export const footerNav: FooterGroup[] = mainFooterNav("");
