import { ProofVideo } from "@/components/home/ProofVideos";
import { homeMedia } from "@/data/homeMedia";

/** Os dois vídeos de prova num trilho de arrastar (scroll-snap). */
const MobileProof = () => (
  <section className="home-m__sec home-m__sec--band" aria-labelledby="home-m-proof">
    <h2 id="home-m-proof">Quem já trabalhou com a gente</h2>
    <div className="home-m__rail" tabIndex={0} role="group" aria-label="Vídeos">
      <ProofVideo
        className="home-m__vid"
        video={homeMedia.ceo}
        caption="Fábio, CEO da Hexamedical, sobre o mercado de equipamentos e como adequar a solução à realidade de cada serviço."
      />
      <ProofVideo
        className="home-m__vid home-m__vid--tall"
        video={homeMedia.testimonials}
        caption="Clientes contam por que confiam na Hexamedical. Depoimentos gravados em feira do setor."
      />
    </div>
  </section>
);

export default MobileProof;
