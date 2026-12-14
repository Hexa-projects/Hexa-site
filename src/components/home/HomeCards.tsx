import { ArrowRight } from "lucide-react";
import type { PageCard } from "@/components/page/CardGrid";
import PageLink from "@/components/page/PageLink";

/**
 * Grade de cartelas da home (Especialidades e Serviços). Foto inteira sobre base branca;
 * sem foto, a cartela vira um painel `--wash` com o título grande.
 */
const HomeCards = ({ items, columns }: { items: PageCard[]; columns: 3 | 4 }) => (
  <ul className={`home-cards home-cards--${columns}`}>
    {items.map((item) => (
      <li key={item.title} className={item.image ? "home-card" : "home-card home-card--text"}>
        <PageLink href={item.href ?? "#"} className="home-card__link">
          <span className={item.fill ? "home-card__plinth home-card__plinth--fill" : "home-card__plinth"}>
            {item.image ? (
              <img src={item.image.src} width={item.image.width} height={item.image.height} alt={item.image.alt} loading="lazy" decoding="async" />
            ) : (
              <span className="home-card__mark" aria-hidden="true">
                {item.title}
              </span>
            )}
          </span>
          <span className="home-card__text">
            <span className="home-card__title">{item.title}</span>
            {(item.meta ?? item.body) && <span className="home-card__meta">{item.meta ?? item.body}</span>}
            <span className="home-card__go">
              Conheça <ArrowRight aria-hidden="true" />
            </span>
          </span>
        </PageLink>
      </li>
    ))}
  </ul>
);

export default HomeCards;
