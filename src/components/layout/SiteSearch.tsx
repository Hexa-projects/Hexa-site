import { forwardRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { searchSite, searchVetSite, type SearchHit } from "@/data/searchIndex";
import { whatsappHref } from "@/data/home";
import { useSite } from "./SiteContext";

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  /** Mostrado enquanto não há busca. */
  children: ReactNode;
  onNavigate?: () => void;
};

const groups: SearchHit["group"][] = ["Equipamentos", "Serviços", "Páginas"];

const SiteSearch = forwardRef<HTMLInputElement, Props>(({ query, onQueryChange, children, onNavigate }, ref) => {
  const site = useSite();
  const trimmed = query.trim();
  const hits = trimmed ? (site.id === "vet" ? searchVetSite(site.basePath, trimmed) : searchSite(trimmed)) : [];

  return (
    <div className="site-search">
      <label className="site-search__field">
        <Search aria-hidden="true" />
        <input
          ref={ref}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          aria-label="Buscar equipamento ou serviço"
          placeholder="Buscar equipamento ou serviço"
          autoComplete="off"
          enterKeyHint="search"
        />
      </label>

      {!trimmed && children}

      {trimmed && hits.length === 0 && (
        <p className="site-search__empty" role="status">
          Nada encontrado para “{trimmed}”.{" "}
          <a href={whatsappHref(site.whatsappMessage)} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </p>
      )}

      {trimmed &&
        hits.length > 0 &&
        groups.map((group) => {
          const items = hits.filter((hit) => hit.group === group);
          if (!items.length) return null;
          return (
            <section key={group} className="mm-group">
              <h2>{group}</h2>
              <div className="mm-list">
                {items.map((hit) => (
                  <Link key={hit.href} to={hit.href} onClick={onNavigate}>
                    {hit.image ? <img src={hit.image.src} alt="" width={60} height={60} loading="lazy" /> : <span aria-hidden="true" />}
                    <span className="mm-list__text">
                      <b>{hit.title}</b>
                      <small>{hit.meta}</small>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
    </div>
  );
});
SiteSearch.displayName = "SiteSearch";

export default SiteSearch;
