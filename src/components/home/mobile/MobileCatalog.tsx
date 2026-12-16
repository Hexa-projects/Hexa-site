import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { showroom, showroomFilters, type ShowroomFilter } from "@/data/home";
import { serviceOrder, services } from "@/data/pages/services";
import NavAnchor from "@/components/layout/NavAnchor";
import { isAbsoluteHref } from "@/lib/site";

const LIMIT = 5;
type Segment = "equipamentos" | "servicos";

/** Catálogo: segmento Equipamentos | Serviços, filtros só com itens e no máximo 5 linhas. */
const MobileCatalog = () => {
  const [segment, setSegment] = useState<Segment>("equipamentos");
  const [filter, setFilter] = useState<ShowroomFilter>("todos");
  const filters = showroomFilters.filter((item) => item.id === "todos" || showroom.some((model) => model.filters.includes(item.id as Exclude<ShowroomFilter, "todos">)));
  const items = showroom.filter((item) => filter === "todos" || item.filters.includes(filter as Exclude<ShowroomFilter, "todos">)).slice(0, LIMIT);

  return (
    <section className="home-m__sec home-m__sec--band" aria-labelledby="home-m-catalog">
      <h2 id="home-m-catalog">Catálogo</h2>
      <div className="home-m__seg">
        <button type="button" aria-pressed={segment === "equipamentos"} onClick={() => setSegment("equipamentos")}>
          Equipamentos
        </button>
        <button type="button" aria-pressed={segment === "servicos"} onClick={() => setSegment("servicos")}>
          Serviços
        </button>
      </div>

      {segment === "equipamentos" ? (
        <>
          <div className="home-m__chips">
            {filters.map((item) => (
              <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <div className="home-m__list">
            {items.map((item) => (
              <NavAnchor key={item.id} item={{ href: item.href, external: isAbsoluteHref(item.href) }}>
                <img className={item.fill ? "is-cover" : undefined} src={item.image.src} width={item.image.width} height={item.image.height} alt="" loading="lazy" />
                <span>
                  <b>{item.name}</b>
                  <span>{item.line}</span>
                </span>
                <ChevronRight aria-hidden="true" />
              </NavAnchor>
            ))}
          </div>
          <Link className="home-m__more" to="/solucoes">
            Ver todos os equipamentos
          </Link>
        </>
      ) : (
        <>
          <div className="home-m__list">
            {serviceOrder.map((slug) => {
              const service = services[slug];
              return (
                <Link key={slug} to={`/servicos/${slug}`}>
                  <img className="is-cover" src={service.hero.src} width={service.hero.width} height={service.hero.height} alt="" loading="lazy" />
                  <span>
                    <b>{service.title}</b>
                    <span>{service.eyebrow}</span>
                  </span>
                  <ChevronRight aria-hidden="true" />
                </Link>
              );
            })}
          </div>
          <Link className="home-m__more" to="/servicos">
            Ver todos os serviços
          </Link>
        </>
      )}
    </section>
  );
};

export default MobileCatalog;
