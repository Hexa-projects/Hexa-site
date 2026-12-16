import { createContext, useContext, type ReactNode } from "react";
import { mainFooterNav, mainNavigation, type FooterGroup, type NavItem } from "@/data/navigation";
import { SITE_URL } from "@/data/routes";
import { currentHostname } from "@/lib/site";

/** O que o cabeçalho, o rodapé, o WhatsApp e o link canônico precisam saber do site em que a página está. */
export type SiteConfig = {
  id: "main" | "vet";
  basePath: "" | "/vet";
  canonicalOrigin: string;
  brand: { label: string; tag?: string };
  navigation: NavItem[];
  footerNav: FooterGroup[];
  /** Contato do próprio site, já com o basePath. */
  contactHref: string;
  /** Política de Privacidade e Termos, no fim do rodapé (no domínio Vet, são as páginas do site principal). */
  legalLinks: NavItem[];
  whatsappMessage: string;
};

/** Site principal. Puro: o único dado de ambiente é o host, que muda o destino do botão da Linha Veterinária. */
export const mainSite = (hostname: string): SiteConfig => ({
  id: "main",
  basePath: "",
  canonicalOrigin: SITE_URL,
  brand: { label: "Hexamedical" },
  navigation: mainNavigation(hostname),
  footerNav: mainFooterNav(hostname),
  contactHref: "/contato",
  legalLinks: [
    { label: "Política de Privacidade", href: "/politica-de-privacidade" },
    { label: "Termos de Uso", href: "/termos" },
  ],
  whatsappMessage: "Olá! Vim pelo site da Hexamedical.",
});

/** Caminho dentro do site: `/` vira a raiz do site (`/vet` no Vet fora do domínio próprio). */
export const sitePath = (site: SiteConfig, path: string): string => (path === "/" ? site.basePath || "/" : `${site.basePath}${path}`);

const SiteContext = createContext<SiteConfig | null>(null);

export const SiteProvider = ({ value, children }: { value: SiteConfig; children: ReactNode }) => (
  <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
);

export const useSite = (): SiteConfig => useContext(SiteContext) ?? mainSite(currentHostname());
