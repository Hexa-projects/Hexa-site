import { useState } from "react";
import { ArrowRight } from "lucide-react";
import PageLink from "@/components/page/PageLink";
import SiteLeadDialog, { type LeadTopic } from "@/components/home/SiteLeadDialog";
import { mobileUnitSpotlight as copy, mobileUnitTopic, mobileUnitVideo as video } from "@/data/pages/mobileUnit";
import "@/styles/mobile-unit.css";

/**
 * Bloco da Carreta da Saúde na home (computador e celular), logo depois do carrossel: texto curto com os fatos e o vídeo
 * de 30 s. O vídeo só baixa quando a pessoa aperta o play (capa + preload="none"). O botão abre o mesmo formulário da
 * triagem (SiteLeadDialog) com o assunto da carreta.
 */
const MobileUnitSpotlight = () => {
  const [topic, setTopic] = useState<LeadTopic | null>(null);

  return (
    <section className="unit-spot" aria-labelledby="unit-spot-title">
      <div className="unit-spot__copy">
        <h2 id="unit-spot-title" data-reveal="title">
          {copy.title}
        </h2>
        {copy.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="unit-spot__actions">
          <button type="button" className="button button--primary" aria-haspopup="dialog" data-message={mobileUnitTopic.whatsappText} onClick={() => setTopic(mobileUnitTopic)}>
            {copy.cta} <ArrowRight aria-hidden="true" />
          </button>
          <PageLink className="text-link" href={copy.link.href}>
            {copy.link.label} <ArrowRight aria-hidden="true" />
          </PageLink>
        </div>
      </div>
      <div className="unit-spot__media">
        <video controls playsInline preload="none" poster={video.poster} width={video.width} height={video.height} aria-label={video.label}>
          <source src={video.mp4} type="video/mp4" />
        </video>
      </div>
      <SiteLeadDialog topic={topic} onClose={() => setTopic(null)} />
    </section>
  );
};

export default MobileUnitSpotlight;
