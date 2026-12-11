import type { CompanyFact } from "@/data/home";

/** Faixa de números, no padrão dos números da empresa na home: o primeiro leva o fio laranja. */
const FactStrip = ({ items }: { items: CompanyFact[] }) => (
  // No celular, 3 ou 4 dados de rótulo curto viram cartões lado a lado; rótulo longo vira linha (valor e rótulo).
  <dl className={items.length >= 3 && items.length <= 4 && items.every((fact) => fact.label.length <= 20) ? "page-facts page-facts--tiles" : "page-facts"}>
    {items.map((fact) => (
      <div key={fact.value} className="page-facts__item" data-reveal="item">
        <dt>{fact.value}</dt>
        <dd>{fact.label}</dd>
      </div>
    ))}
  </dl>
);

export default FactStrip;
