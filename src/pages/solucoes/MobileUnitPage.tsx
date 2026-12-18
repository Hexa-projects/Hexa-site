import { useState } from "react";
import { ArrowRight, Building2, Hospital, Landmark, Network, type LucideIcon } from "lucide-react";
import PageShell from "@/components/page/PageShell";
import PageHero from "@/components/page/PageHero";
import PageSection from "@/components/page/PageSection";
import CardGrid from "@/components/page/CardGrid";
import PointList from "@/components/page/PointList";
import Faq from "@/components/page/Faq";
import PageContact from "@/components/page/PageContact";
import SiteLeadDialog, { type LeadTopic } from "@/components/home/SiteLeadDialog";
import { whatsappHref } from "@/data/home";
import { contactPaths } from "@/data/pages/solutions";
import { mobileUnit as page, mobileUnitTopic } from "@/data/pages/mobileUnit";
import "@/styles/mobile-unit.css";

const AUDIENCE_ICONS: Record<(typeof page.audience.items)[number]["icon"], LucideIcon> = {
  secretaria: Building2,
  prefeitura: Landmark,
  consorcio: Network,
  operador: Hospital,
};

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
        layout="showcase"
        actions={[
          { label: "Conversar pelo WhatsApp", href: whatsappHref(page.whatsappText), kind: "primary" },
          { label: "Ver a ressonância da unidade", href: "/solucoes/magnifico-open", kind: "quiet" },
        ]}
        eyebrow={page.eyebrow}
      />

      <PageSection id="para-quem-e" title={page.audience.title} intro={page.audience.intro}>
        <ul className="unit-audience">
          {page.audience.items.map(({ label, icon }) => {
            const Icon = AUDIENCE_ICONS[icon];
            return (
              <li key={label} className="unit-audience__item" data-reveal="item">
                <span className="unit-audience__icon">
                  <Icon aria-hidden="true" strokeWidth={1.75} />
                </span>
                <span className="unit-audience__label">{label}</span>
              </li>
            );
          })}
        </ul>
      </PageSection>

      <PageSection id="a-bordo" title={page.onBoard.title} intro={page.onBoard.intro}>
        <ol className="unit-board">
          {page.onBoard.items.map((item, index) => (
            <li key={item.title} className="unit-board__item" data-reveal="item">
              <figure className="unit-board__media">
                <img src={item.image.src} width={item.image.width} height={item.image.height} alt={item.image.alt} loading="lazy" decoding="async" />
              </figure>
              <span className="unit-board__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection id="quem-faz" title={page.partners.title} intro={page.partners.intro}>
        <CardGrid items={page.partners.cards} />
      </PageSection>

      <PageSection id="como-funciona" title={page.how.title} intro={page.how.intro}>
        <PointList items={page.how.points} />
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
