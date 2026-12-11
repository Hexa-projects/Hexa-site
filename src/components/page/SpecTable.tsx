import { useId, useState } from "react";
import { useMobileLayout } from "@/hooks/useMobileLayout";

/** No celular a ficha abre com estas linhas; o resto fica atrás do botão. */
const MOBILE_ROWS = 6;

/** Ficha técnica: tabela de dados do fabricante, sempre com a fonte declarada embaixo. No celular, 6 linhas e um botão para o resto. */
const SpecTable = ({ caption, source, rows }: { caption: string; source: string; rows: [string, string][] }) => {
  const mobile = useMobileLayout();
  const [expanded, setExpanded] = useState(false);
  const bodyId = useId();
  const folded = mobile && rows.length > MOBILE_ROWS;
  const shown = folded && !expanded ? rows.slice(0, MOBILE_ROWS) : rows;

  return (
    <div className="page-spec" data-reveal="media">
      {/* Papéis explícitos: o CSS do celular troca o display e, sem eles, alguns navegadores perdem a semântica de tabela. */}
      <table role="table">
        <caption>{caption}</caption>
        <tbody id={bodyId} role="rowgroup">
          {shown.map(([label, value]) => (
            <tr key={label} role="row">
              <th scope="row" role="rowheader">
                {label}
              </th>
              <td role="cell">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {folded && (
        <button type="button" className="page-spec__more" aria-expanded={expanded} aria-controls={bodyId} onClick={() => setExpanded((open) => !open)}>
          {expanded ? "Mostrar menos" : `Ver as ${rows.length} linhas da ficha`}
        </button>
      )}
      <p className="page-spec__source">Fonte: {source}</p>
    </div>
  );
};

export default SpecTable;
