import { useRef, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useSite } from "@/components/layout/SiteContext";
import { usePageReveal } from "@/motion/usePageReveal";
import { canonicalUrl } from "@/data/routes";
import { useMobileLayout } from "@/hooks/useMobileLayout";
import SectionTabs from "./SectionTabs";
import "@/styles/page.css";
import "@/styles/page-mobile.css";

/**
 * Casca de toda página interna: cabeçalho claro, rodapé, título "<página> | Hexamedical" (ou "| Hexamedical Vet" no site Vet), descrição e link canônico.
 * Os movimentos do kit (usePageReveal) rodam aqui, uma vez para a página inteira:
 * as páginas só marcam `data-reveal` e não chamam o hook de novo.
 */
const PageShell = ({
  title,
  description,
  canonical = true,
  children,
}: {
  title: string;
  description: string;
  /** `false` na 404: a URL pedida não é uma página do site, então não há canônico. */
  canonical?: boolean;
  children: ReactNode;
}) => {
  const root = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const site = useSite();
  // O canônico é o caminho do próprio site: no Vet fora do domínio dele, o /vet da frente sai.
  const sitePathname = site.basePath && pathname.startsWith(site.basePath) ? pathname.slice(site.basePath.length) || "/" : pathname;
  usePageReveal(root);
  const mobile = useMobileLayout();

  return (
    <Layout>
      <Helmet>
        <title>{`${title} | ${site.brand.label}`}</title>
        <meta name="description" content={description} />
        {canonical && <link rel="canonical" href={canonicalUrl(sitePathname, site.canonicalOrigin)} />}
      </Helmet>
      {mobile && <SectionTabs root={root} />}
      <div ref={root} className="page">
        {children}
      </div>
    </Layout>
  );
};

export default PageShell;
