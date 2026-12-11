import { ChevronRight, Search } from "lucide-react";
import { companyFacts, heroCopy, lifecycle, triage, whatsappHref } from "@/data/home";
import { homeMedia } from "@/data/homeMedia";
import { openMobileMenu } from "@/lib/mobileMenu";
import MobileCatalog from "./MobileCatalog";
import MobileStages from "./MobileStages";
import MobileProof from "./MobileProof";
import "@/styles/home-mobile.css";

/**
 * Home do celular (desenho A + C). A busca da abertura abre o menu do cabeçalho com foco no campo
 * pelo evento de `openMobileMenu`, o mesmo caminho do botão "Buscar" do cabeçalho.
 */
const MobileHome = () => {
  const poster = homeMedia.tunnel.mobile;
  return (
    <div className="home-m">
      <section className="home-m__hero" aria-labelledby="hero-title">
        <img src={poster.poster} width={poster.width} height={poster.height} alt={poster.label} />
        <div className="home-m__hero-copy">
          <h1 id="hero-title">{heroCopy.title}</h1>
          <p>{heroCopy.lead}</p>
          <a href="#contato" className="button button--primary home-m__cta">
            Falar com especialista
          </a>
          <button type="button" className="home-m__search" onClick={() => openMobileMenu({ search: true })}>
            <Search aria-hidden="true" />
            <span>Buscar equipamento ou serviço</span>
          </button>
        </div>
      </section>

      <dl className="home-m__band" aria-label="A Hexamedical em números">
        {companyFacts.map((fact) => (
          <div key={fact.value}>
            <dt>{fact.value}</dt>
            <dd>{fact.label}</dd>
          </div>
        ))}
      </dl>

      <section id="contato" className="home-m__sec" aria-labelledby="home-m-need">
        <h2 id="home-m-need">Do que você precisa?</h2>
        <div className="home-m__need">
          {triage.map((item) => {
            const image = lifecycle.find((stage) => stage.id === item.stage)?.image;
            return (
              <a key={item.id} href={whatsappHref(item.whatsappText)} target="_blank" rel="noopener noreferrer">
                {image && <img src={image.src} width={image.width} height={image.height} alt="" loading="lazy" />}
                <span>
                  <b>{item.title}</b>
                  <span>{item.body}</span>
                </span>
                <ChevronRight aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </section>

      <MobileCatalog />
      <MobileStages />
      <MobileProof />
    </div>
  );
};

export default MobileHome;
