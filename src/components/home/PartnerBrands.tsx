import { partnerBrands } from "@/data/homeSections";

/** Marcas em texto, até chegarem os logos oficiais. */
const PartnerBrands = () => (
  <section className="brands" aria-labelledby="brands-title">
    <div className="brands__inner">
      <h2 id="brands-title">Marcas com que trabalhamos</h2>
      <ul className="brands__list">
        {partnerBrands.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  </section>
);

export default PartnerBrands;
