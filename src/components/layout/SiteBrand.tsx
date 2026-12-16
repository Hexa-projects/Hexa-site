import { Link } from "react-router-dom";
import { sitePath, useSite } from "./SiteContext";

/** Logo do site com, no Vet, a etiqueta pequena ao lado. O link leva à página inicial do próprio site. */
const SiteBrand = ({ width, height, onClick }: { width: number; height: number; onClick?: () => void }) => {
  const site = useSite();
  const { label, tag } = site.brand;
  // "Hexamedical Vet" já traz a etiqueta no nome: o leitor de tela não repete "Vet".
  const name = tag && !label.endsWith(tag) ? `${label} ${tag}` : label;
  return (
    <Link
      to={sitePath(site, "/")}
      className="site-header__brand"
      aria-label={`${name}, página inicial`}
      onClick={onClick}
    >
      <img src="/assets/brand/hexamedical-logo.webp" alt={label} width={width} height={height} className="site-header__logo" />
      {tag && (
        <span className="site-header__tag" aria-hidden="true">
          {tag}
        </span>
      )}
    </Link>
  );
};

export default SiteBrand;
