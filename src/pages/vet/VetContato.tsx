import { useSite } from "@/components/layout/SiteContext";
import PageShell from "@/components/page/PageShell";
import PageHero from "@/components/page/PageHero";
import PageSection from "@/components/page/PageSection";
import ChannelList from "@/components/page/ChannelList";
import PageContact from "@/components/page/PageContact";
import { vetContact, vetPages } from "@/data/pages/vet";

/** /contato do Vet: a triagem por WhatsApp com a mensagem do Vet, telefone, e-mail e horário. Sem formulário. */
const VetContato = () => {
  const { basePath } = useSite();
  const page = vetContact(basePath);
  const pages = vetPages(basePath);

  return (
    <PageShell title={page.docTitle} description={page.description}>
      <PageHero tone="light" title={page.title} lead={page.lead} crumbs={[{ label: "Início", href: pages.at("/") }, { label: page.title }]} />
      <PageContact title={page.triageTitle} paths={page.paths} channelsLink={false} />
      <PageSection id="canais" title={page.channelsTitle} intro={page.channelsIntro}>
        <ChannelList items={page.channels} />
      </PageSection>
    </PageShell>
  );
};

export default VetContato;
