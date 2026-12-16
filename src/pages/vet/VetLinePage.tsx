import { useSite } from "@/components/layout/SiteContext";
import PageShell from "@/components/page/PageShell";
import PageHero from "@/components/page/PageHero";
import PageSection from "@/components/page/PageSection";
import CardGrid from "@/components/page/CardGrid";
import FactStrip from "@/components/page/FactStrip";
import PointList from "@/components/page/PointList";
import Faq from "@/components/page/Faq";
import PageContact from "@/components/page/PageContact";
import { whatsappHref } from "@/data/home";
import { vetPages, vetRmPage, vetTcPage } from "@/data/pages/vet";

/** /ressonancia-magnetica (4 sistemas, 3 com folheto) e /tomografia (os 2 TurboTom) do Hexamedical Vet. */
const VetLinePage = ({ kind }: { kind: "rm" | "tc" }) => {
  const { basePath, contactHref } = useSite();
  const pages = vetPages(basePath);
  const crumbs = (label: string) => [{ label: "Início", href: pages.at("/") }, { label }];

  if (kind === "rm") {
    const page = vetRmPage(basePath);
    return (
      <PageShell title={page.docTitle} description={page.description}>
        <PageHero
          tone="accent"
          title={page.title}
          lead={page.lead}
          crumbs={crumbs("Ressonância Magnética")}
          media={page.hero}
          actions={[
            { label: "Conversar pelo WhatsApp", href: whatsappHref(page.whatsappText), kind: "primary" },
            { label: "Ver os sistemas", href: `${pages.at("/ressonancia-magnetica")}#sistemas`, kind: "quiet" },
          ]}
          eyebrow={page.eyebrow}
        />
        <PageSection id="sistemas" title="Os quatro sistemas" intro="Escolha o modelo para ver os dados do fabricante, ou baixe o folheto em PDF.">
          <CardGrid items={page.cards} />
        </PageSection>
        <PageSection id="como-escolher" title={page.choose.title} intro={page.choose.intro}>
          <PointList items={page.choose.points} />
        </PageSection>
        <PageSection id="perguntas" title="Perguntas frequentes">
          <Faq items={page.faq} />
        </PageSection>
        <PageContact
          paths={pages.contactPaths({ title: page.contactTitle, whatsappText: page.whatsappText })}
          channelsHref={contactHref}
        />
      </PageShell>
    );
  }

  const page = vetTcPage(basePath);
  return (
    <PageShell title={page.docTitle} description={page.description}>
      <PageHero
        tone="accent"
        title={page.title}
        lead={page.lead}
        crumbs={crumbs("Tomografia")}
        media={page.hero}
        actions={[
          { label: "Conversar pelo WhatsApp", href: whatsappHref(page.whatsappText), kind: "primary" },
          { label: "Ver os sistemas", href: `${pages.at("/tomografia")}#sistemas`, kind: "quiet" },
        ]}
        eyebrow={page.eyebrow}
      />
      <PageSection id="sistemas" title="Os dois TurboTom" intro="Dois sistemas da plataforma TurboTom 1S, da WDM.">
        <CardGrid items={page.cards} />
      </PageSection>
      <PageSection id="em-numeros" title={page.facts.title} intro={page.facts.intro}>
        <FactStrip items={page.facts.items} />
      </PageSection>
      <PageSection id="perguntas" title="Perguntas frequentes">
        <Faq items={page.faq} />
      </PageSection>
      <PageContact paths={pages.contactPaths({ title: page.contactTitle, whatsappText: page.whatsappText, href: pages.at("/tomografia"), linkLabel: "Ver a tomografia" })} channelsHref={contactHref} />
    </PageShell>
  );
};

export default VetLinePage;
