import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { MediaImage } from "@/data/homeMedia";
import PageLink from "./PageLink";

export type PageCard = {
  title: string;
  body?: string;
  href?: string;
  image?: MediaImage;
  /** Linha curta acima do texto: fabricante, modalidade ou um dado do equipamento. */
  meta?: string;
  /** Foto de cena (não recorte): cobre a base inteira, como a variante fill da vitrine. */
  fill?: boolean;
  /** Atalhos abaixo do card (ver detalhes, baixar o folheto): links próprios, fora do link do card. */
  actions?: { label: string; href: string; download?: boolean }[];
};

/**
 * Colunas no desktop para a linha fechar sem card sobrando: 3 a 5 cards numa linha só, 6 e 9 em 3 colunas, 8 e 12 em 4.
 * Quantidades que não fecham (1, 2, 7, 10, 11...) seguem a grade automática.
 */
function evenColumns(count: number): number | undefined {
  if (count >= 3 && count <= 5) return count;
  if (count > 5 && count % 4 === 0) return 4;
  if (count > 5 && count % 3 === 0) return 3;
  return undefined;
}

/**
 * Grade de cards no padrão da vitrine da home. Com imagem: o equipamento inteiro sobre a base branca 4:3.
 * Sem imagem: painel branco com fio, que muda de tom no hover (nada levanta).
 */
const CardGrid = ({ items }: { items: PageCard[] }) => {
  const columns = evenColumns(items.length);
  return (
    <ul
      className={items.length > 0 && items.every((item) => item.image) ? "page-cards page-cards--media" : "page-cards"}
      style={columns ? ({ "--cards-cols": String(columns) } as CSSProperties) : undefined}
    >
      {items.map((item) => {
        // Só endereço de outro site leva a seta diagonal; rota e âncora da própria página levam a seta reta.
        const external = item.href ? /^https?:/.test(item.href) : false;
        const body = (
          <>
            {item.image && (
              <span className="page-card__plinth">
                <img src={item.image.src} width={item.image.width} height={item.image.height} alt={item.image.alt} loading="lazy" decoding="async" />
              </span>
            )}
            <div className="page-card__text">
              <h3 className="page-card__title">
                {item.title}
                {item.href && (external ? <ArrowUpRight aria-hidden="true" /> : <ArrowRight aria-hidden="true" />)}
              </h3>
              {item.meta && <p className="page-card__meta">{item.meta}</p>}
              {item.body && <p className="page-card__body">{item.body}</p>}
            </div>
          </>
        );
        const className = ["page-card", item.image ? "page-card--media" : "page-card--text", item.fill ? "page-card--fill" : "", item.actions ? "page-card--actions" : ""].filter(Boolean).join(" ");
        return (
          <li key={item.title} className={className} data-reveal="item">
            {item.href ? (
              <PageLink href={item.href} className="page-card__link">
                {body}
              </PageLink>
            ) : (
              <div className="page-card__link">{body}</div>
            )}
            {item.actions && (
              <div className="page-card__actions">
                {item.actions.map((action) => (
                  <PageLink key={action.label} href={action.href} download={action.download} className="text-link">
                    {action.label}
                  </PageLink>
                ))}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default CardGrid;
