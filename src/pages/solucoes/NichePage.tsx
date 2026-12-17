import PageShell from "@/components/page/PageShell";
import PageHero from "@/components/page/PageHero";
import PageSection from "@/components/page/PageSection";
import CardGrid from "@/components/page/CardGrid";
import PointList from "@/components/page/PointList";
import Faq from "@/components/page/Faq";
import PageContact from "@/components/page/PageContact";
import ViabilityCalculator from "@/components/page/ViabilityCalculator";
import NotFound from "@/pages/NotFound";
import { whatsappHref } from "@/data/home";
import { contactPaths } from "@/data/pages/solutions";
import { niches } from "@/data/pages/niches";

/**
 * Página de nicho (/solucoes/ortopedia, /solucoes/clinicas-de-imagem), montada só com o kit e com `niches[slug]`.
 * Ordem: promessa, o que muda, a conta (calculadora), equipamento indicado, serviço, perguntas e contato com entrega.
 */
const NichePage = ({ slug }: { slug: string }) => {
  const niche = Object.prototype.hasOwnProperty.call(niches, slug) ? niches[slug] : undefined;
  if (!niche) return <NotFound />;

  return (
    <PageShell title={niche.docTitle} description={niche.description}>
      <PageHero
        tone="accent"
        title={niche.title}
        lead={niche.lead}
        crumbs={[{ label: "Início", href: "/" }, { label: "Soluções", href: "/solucoes" }, { label: niche.crumb }]}
        media={niche.hero}
        actions={[
          { label: "Fazer a conta", href: "#a-conta", kind: "primary" },
          { label: "Falar pelo WhatsApp", href: whatsappHref(niche.contact.whatsappText), kind: "quiet" },
        ]}
        eyebrow={niche.eyebrow}
      />

      <PageSection id="o-que-muda" title="O que muda na sua clínica" intro={niche.changes.intro}>
        <PointList items={niche.changes.points} />
      </PageSection>

      <PageSection id="a-conta" title="A conta" intro={niche.calc.intro}>
        <ViabilityCalculator nicheName={niche.nicheName} nicheText={niche.nicheText} />
      </PageSection>

      <PageSection id="equipamento" title="Equipamento indicado" intro={niche.equipment.intro}>
        <CardGrid items={niche.equipment.cards} />
      </PageSection>

      <PageSection id="do-projeto-a-manutencao" title="Do projeto à manutenção" intro={niche.services.intro}>
        <PointList items={niche.services.points} />
      </PageSection>

      <PageSection id="perguntas" title="Perguntas frequentes">
        <Faq items={niche.faq} />
      </PageSection>

      <PageContact paths={contactPaths({ title: niche.contact.title, body: niche.contact.body, whatsappText: niche.contact.whatsappText })} />
    </PageShell>
  );
};

export default NichePage;
