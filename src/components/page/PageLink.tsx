import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { externalLandings } from "@/data/routes";
import { VET_ORIGIN } from "@/lib/site";

/** Landing servida por encaminhamento da Vercel (ex.: /lp/careverse/): não existe no app, então o clique precisa sair do roteador. */
const isExternalLanding = (href: string) => {
  const pathname = href.split(/[?#]/)[0];
  return externalLandings.some(({ path }) => pathname === path || pathname.startsWith(`${path}/`));
};

/**
 * Link do kit: rota interna vai pelo roteador; landing encaminhada e o domínio Vet (outro app) vão por navegação normal, na mesma aba;
 * endereço externo (WhatsApp, fabricante) abre em nova aba.
 */
const PageLink = ({ href, className, download, children }: { href: string; className?: string; download?: boolean; children: ReactNode }) =>
  !download && href.startsWith("/") && !isExternalLanding(href) ? (
    <Link to={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className} {...(download ? { download: "" } : {})} {...(/^https?:/.test(href) && !href.startsWith(VET_ORIGIN) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );

export default PageLink;
