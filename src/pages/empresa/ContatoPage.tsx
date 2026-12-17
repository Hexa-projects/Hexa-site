import PageShell from "@/components/page/PageShell";
import PageHero from "@/components/page/PageHero";
import PageSection from "@/components/page/PageSection";
import CardGrid from "@/components/page/CardGrid";
import PageContact from "@/components/page/PageContact";
import CompanyInfo from "@/components/page/CompanyInfo";
import SiteLeadForm from "@/components/home/SiteLeadForm";
import { triage } from "@/data/home";
import { contactPage } from "@/data/pages/company";

/**
 * /contato: o formulário aberto ao lado dos dados da empresa (uma coluna no celular, com o formulário primeiro),
 * depois a triagem completa por WhatsApp e a Ouvidoria. Sem telefone para ligar. O formulário aberto grava o lead,
 * manda a cópia por e-mail e abre o WhatsApp, como a janela da triagem. A triagem aqui não mostra "Ver todos os
 * canais" (seria um link para a própria página).
 */
const ContatoPage = () => (
  <PageShell title={contactPage.docTitle} description={contactPage.description}>
    <PageHero tone="light" title={contactPage.title} lead={contactPage.lead} crumbs={[{ label: "Início", href: "/" }, { label: contactPage.title }]} />

    <section className="page-section page-section--light contact-split" aria-label="Formulário e dados da empresa">
      <div className="page-section__inner contact-split__inner">
        <section className="contact-split__form" aria-labelledby="contato-form-title">
          <h2 id="contato-form-title">{contactPage.formTitle}</h2>
          <p className="contact-split__intro">{contactPage.formIntro}</p>
          <SiteLeadForm topic={null} />
        </section>
        <CompanyInfo />
      </div>
    </section>

    <PageContact title={contactPage.triageTitle} paths={triage} channelsLink={false} />

    <PageSection id="ouvidoria" title={contactPage.ouvidoriaTitle}>
      <CardGrid items={[contactPage.ouvidoriaCard]} />
    </PageSection>
  </PageShell>
);

export default ContatoPage;
