import type { CSSProperties } from "react";
import { partnerBrands } from "@/data/homeSections";

/**
 * Equaliza o peso visual: logos largos ficam mais baixos e logos quase quadrados, mais altos
 * (altura proporcional a 1/raiz da proporção, entre 0,75x e 1,6x da altura base).
 */
const logoScale = (width: number, height: number) => Math.min(1.6, Math.max(0.75, Math.sqrt(3.2 / (width / height))));

const BrandLogos = () => (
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
);

/**
 * Logos oficiais das marcas parceiras, em cores originais, sobre cartelas brancas de mesma altura.
 * No celular entra como seção clara da home (`home-m__sec`), seguindo o ritmo de 48 px das outras dobras.
 */
const PartnerBrands = ({ mobile = false }: { mobile?: boolean }) =>
  mobile ? (
    <section className="home-m__sec home-m__brands" aria-labelledby="home-m-brands">
      <h2 id="home-m-brands">Marcas com que trabalhamos</h2>
      <BrandLogos />
    </section>
  ) : (
    <section className="brands" aria-labelledby="brands-title">
      <div className="brands__inner">
        <h2 id="brands-title">Marcas com que trabalhamos</h2>
        <BrandLogos />
      </div>
    </section>
  );

export default PartnerBrands;
