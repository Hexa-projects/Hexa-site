import { Helmet } from "react-helmet-async";
import PageShell from "@/components/page/PageShell";
import PageHero from "@/components/page/PageHero";
import { useSite } from "@/components/layout/SiteContext";

/** 404 do sistema: qualquer endereço sem rota (inclusive slug inexistente) cai aqui, no hero claro do kit. */
const NotFound = () => {
  const site = useSite();
  // No site Vet os atalhos levam às páginas do Vet: as do site principal não existem no domínio dele.
  const actions =
    site.id === "vet"
      ? [
          { label: "Ir para a página inicial", href: site.basePath || "/", kind: "primary" as const },
          { label: "Ver as ressonâncias", href: `${site.basePath}/ressonancia-magnetica`, kind: "quiet" as const },
          { label: "Falar com a equipe", href: site.contactHref, kind: "quiet" as const },
        ]
      : [
          { label: "Ir para a página inicial", href: "/", kind: "primary" as const },
          { label: "Ver soluções", href: "/solucoes", kind: "quiet" as const },
          { label: "Falar com a equipe", href: "/contato", kind: "quiet" as const },
        ];
  return (
    <PageShell title="Página não encontrada" description="O endereço procurado não existe no site da Hexamedical." canonical={false}>
      <Helmet>
        <meta name="robots" content="noindex" />
      </Helmet>
      <PageHero
        tone="light"
        title="Página não encontrada"
        lead={`O endereço pode ter mudado com o novo site. Comece pela página inicial, veja ${site.id === "vet" ? "as ressonâncias" : "as soluções"} ou fale com a equipe.`}
        crumbs={[{ label: "Início", href: site.basePath || "/" }, { label: "Página não encontrada" }]}
        actions={actions}
      />
    </PageShell>
  );
};

export default NotFound;
