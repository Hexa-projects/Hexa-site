import { ArrowRight } from "lucide-react";
import PageLink from "@/components/page/PageLink";
import { caseRouterCopy, caseRoutes } from "@/data/homeSections";
import "@/styles/case-router.css";

/**
 * "Comece pelo seu caso": seis cartões que levam o visitante ao destino do perfil dele, cada um com uma linha de benefício.
 * Fica na home do computador e do celular, logo depois do bloco da Carreta da Saúde.
 */
const CaseRouter = () => (
  <section className="case-router" aria-labelledby="case-router-title">
    <div className="case-router__head">
      <h2 id="case-router-title" data-reveal="title">
        {caseRouterCopy.title}
      </h2>
      <p>{caseRouterCopy.intro}</p>
    </div>
    <ul className="case-router__list">
      {caseRoutes.map((item) => (
        <li key={item.id}>
          <PageLink className="case-router__card" href={item.href}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <span className="case-router__go" aria-hidden="true">
              <ArrowRight />
            </span>
          </PageLink>
        </li>
      ))}
    </ul>
  </section>
);

export default CaseRouter;
