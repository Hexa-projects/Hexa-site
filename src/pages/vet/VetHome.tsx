import { ArrowRight } from "lucide-react";
import { useSite } from "@/components/layout/SiteContext";
import PageShell from "@/components/page/PageShell";
import PageHero from "@/components/page/PageHero";
import PageSection from "@/components/page/PageSection";
import CardGrid from "@/components/page/CardGrid";
import FactStrip from "@/components/page/FactStrip";
import PointList from "@/components/page/PointList";
import Faq from "@/components/page/Faq";
import PageContact from "@/components/page/PageContact";
import PageLink from "@/components/page/PageLink";
import { whatsappHref } from "@/data/home";
import { vetHome, vetPages } from "@/data/pages/vet";

/** Página inicial do Hexamedical Vet: ressonância Esaote e WDM e tomografia WDM, montada só com o kit. */
const VetHome = () => {
  const { basePath, contactHref } = useSite();
  const home = vetHome(basePath);
  const pages = vetPages(basePath);

  return (
    <PageShell title={home.docTitle} description={home.description}>
      <PageHero
        tone="accent"
        title={home.title}
        lead={home.lead}
        crumbs={[]}
        media={home.hero}
        actions={[
          { label: "Ver as ressonâncias", href: pages.at("/ressonancia-magnetica"), kind: "primary" },
          { label: "Conversar pelo WhatsApp", href: whatsappHref(home.whatsappText), kind: "quiet" },
        ]}
        eyebrow={home.eyebrow}
      />

      <PageSection id="campos" title={home.fields.title} intro={home.fields.intro}>
        <FactStrip items={home.fields.items} />
      </PageSection>

      <PageSection id="ressonancia" title={home.rm.title} intro={home.rm.intro}>
        <CardGrid items={home.rm.cards} />
      </PageSection>

      <PageSection id="pacientes" title={home.patients.title} intro={home.patients.intro}>
        <CardGrid items={home.patients.cards} />
      </PageSection>

      <PageSection
        id="tomografia"
        title={home.tc.title}
        intro={
          <>
            <p>{home.tc.intro}</p>
            <PageLink className="text-link" href={pages.at("/tomografia")}>
              Ver a tomografia <ArrowRight aria-hidden="true" />
            </PageLink>
          </>
        }
      >
        <CardGrid items={home.tc.cards} />
      </PageSection>

      <PageSection id="instalacao" title={home.install.title} intro={home.install.intro} media={home.install.media}>
        <PointList items={home.install.points} />
      </PageSection>

      <PageSection id="perguntas" title="Perguntas frequentes">
        <Faq items={home.faq} />
      </PageSection>

      <PageContact
        title={home.contactTitle}
        paths={pages.contactPaths({ title: home.contactTitle, whatsappText: home.whatsappText })}
        channelsHref={contactHref}
      />
    </PageShell>
  );
};

export default VetHome;
