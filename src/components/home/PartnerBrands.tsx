import type { CSSProperties } from "react";
import { partnerBrands } from "@/data/homeSections";

/**
 * Equaliza o peso visual: logos largos ficam mais baixos e logos quase quadrados, mais altos
 * (altura proporcional a 1/raiz da proporção, entre 0,75x e 1,6x da altura base).
 */
const logoScale = (width: number, height: number) => Math.min(1.6, Math.max(0.75, Math.sqrt(3.2 / (width / height))));

/** Logos oficiais das marcas parceiras, em cores originais, sobre cartelas brancas de mesma altura. */
const PartnerBrands = () => (
  <section className="brands" aria-labelledby="brands-title">
    <div className="brands__inner">
      <h2 id="brands-title">Marcas com que trabalhamos</h2>
      <ul className="brands__list">
        {partnerBrands.map((brand) => (
          <li key={brand.name} className="brands__item">
            <img
              src={brand.logo}
              alt={brand.name}
              width={brand.width}
              height={brand.height}
              loading="lazy"
              decoding="async"
              style={{ "--logo-scale": logoScale(brand.width, brand.height).toFixed(2) } as CSSProperties}
            />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default PartnerBrands;
