import { serviceCard, serviceOrder } from "@/data/pages/services";
import HomeCards from "./HomeCards";

const items = serviceOrder.map((slug) => serviceCard(slug, true));

/** Serviços: os quatro da página /servicos, com a foto de cena de cada um. */
const HomeServices = () => (
  <section className="specialties" aria-labelledby="home-services-title">
    <div className="specialties__head">
      <h2 id="home-services-title">Serviços</h2>
    </div>
    <HomeCards items={items} columns={4} />
  </section>
);

export default HomeServices;
