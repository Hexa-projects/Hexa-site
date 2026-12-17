import { useState } from "react";
import { ArrowRight } from "lucide-react";
import PageShell from "@/components/page/PageShell";
import PageHero from "@/components/page/PageHero";
import PageSection from "@/components/page/PageSection";
import CardGrid from "@/components/page/CardGrid";
import PointList from "@/components/page/PointList";
import PageVideo from "@/components/page/PageVideo";
import Faq from "@/components/page/Faq";
import PageContact from "@/components/page/PageContact";
import SiteLeadDialog, { type LeadTopic } from "@/components/home/SiteLeadDialog";
import { whatsappHref } from "@/data/home";
import { contactPaths } from "@/data/pages/solutions";
import { mobileUnit as page, mobileUnitTopic, mobileUnitVideo } from "@/data/pages/mobileUnit";
import "@/styles/mobile-unit.css";

/** /solucoes/unidade-movel: a Carreta da Saúde, montada só com o kit. O botão de proposta abre o formulário da triagem. */
const MobileUnitPage = () => {
  const [topic, setTopic] = useState<LeadTopic | null>(null);

  return (
    <PageShell title={page.docTitle} description={page.description}>
      <PageHero
        tone="accent"
        title={page.title}
        lead={page.lead}
        crumbs={[{ label: "Início", href: "/" }, { label: "Soluções", href: "/solucoes" }, { label: page.crumb }]}
        media={page.hero}
        actions={[
          { label: "Conversar pelo WhatsApp", href: whatsappHref(page.whatsappText), kind: "primary" },
          { label: "Ver a ressonância da unidade", href: "/solucoes/magnifico-open", kind: "quiet" },
        ]}
        eyebrow={page.eyebrow}
      />

      <PageSection id="para-quem-e" title={page.audience.title} intro={page.audience.intro}>
        <PointList items={page.audience.points} />
      </PageSection>

      <PageSection id="a-bordo" title={page.onBoard.title} intro={page.onBoard.intro}>
        <PointList items={page.onBoard.points} />
      </PageSection>

      <PageSection id="quem-faz" title={page.partners.title} intro={page.partners.intro}>
        <CardGrid items={page.partners.cards} />
      </PageSection>

      <PageSection id="como-funciona" title={page.how.title} intro={page.how.intro}>
        <PointList items={page.how.points} />
      </PageSection>

      <PageSection id="video" title={page.video.title}>
        <PageVideo video={mobileUnitVideo} caption={page.video.caption} />
      </PageSection>

      <PageSection id="perguntas" title="Perguntas frequentes">
        <Faq items={page.faq} />
      </PageSection>

      <PageSection id="proposta" title="Pedir proposta" intro="Conte a região e o público que a unidade vai atender. A equipe responde pelo WhatsApp.">
        <div className="unit-cta">
          <button type="button" className="button button--primary" aria-haspopup="dialog" data-message={mobileUnitTopic.whatsappText} onClick={() => setTopic(mobileUnitTopic)}>
            {page.cta} <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </PageSection>

      <PageContact paths={contactPaths({ title: page.contactTitle, body: page.contactBody, whatsappText: page.whatsappText })} />
      <SiteLeadDialog topic={topic} onClose={() => setTopic(null)} />
    </PageShell>
  );
};

export default MobileUnitPage;
