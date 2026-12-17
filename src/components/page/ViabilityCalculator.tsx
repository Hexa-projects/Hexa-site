import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import SiteLeadDialog, { type LeadTopic } from "@/components/home/SiteLeadDialog";
import "@/styles/viability.css";

const brl = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Texto sempre visível: a conta é do visitante, não uma promessa. */
export const VIABILITY_DISCLAIMER = "Conta com os seus números, não é promessa de resultado. Custos, impostos, financiamento e operação entram no estudo de viabilidade.";

const MAX_EXAMS = 100_000;
const MAX_PRICE = 1_000_000;

/**
 * Lê um número escrito do jeito brasileiro: ponto de milhar ("1.200") e vírgula decimal ("900,50"), com ou sem "R$" e espaços.
 * Um ponto só vira decimal quando não forma milhar ("900.5"). Até duas casas decimais. Qualquer outra coisa (texto, sinal,
 * "1.0000") devolve NaN, para o campo avisar em vez de calcular com um número que a pessoa não quis dizer.
 */
const parseBrazilianNumber = (raw: string): number => {
  const text = raw.replace(/R\$/gi, "").replace(/\s/g, "");
  if (text === "") return Number.NaN;
  if (/^\d{1,3}(\.\d{3})*(,\d{1,2})?$/.test(text) || /^\d+,\d{1,2}$/.test(text)) {
    return Number(text.replace(/\./g, "").replace(",", "."));
  }
  if (/^\d+(\.\d{1,2})?$/.test(text)) return Number(text);
  return Number.NaN;
};

/** Valor aceito, ou 0 quando vazio, fora do formato ou fora dos limites (exames: inteiro de 1 a 100.000; valor: R$ 0,01 a R$ 1.000.000). */
const accepted = (raw: string, kind: "exams" | "price") => {
  const n = parseBrazilianNumber(raw);
  if (kind === "exams") return Number.isInteger(n) && n >= 1 && n <= MAX_EXAMS ? n : 0;
  return n >= 0.01 && n <= MAX_PRICE ? n : 0;
};

/**
 * "A conta" das páginas de nicho: exames por mês e valor médio por exame, sem valor padrão. O resultado só aparece com as duas
 * entradas válidas (maiores que zero) e a ressalva fica sempre à vista. O botão abre o formulário com os números no WhatsApp.
 */
const ViabilityCalculator = ({ nicheName, nicheText }: { nicheName: string; nicheText: string }) => {
  const id = useId().replace(/:/g, "");
  const [exams, setExams] = useState("");
  const [price, setPrice] = useState("");
  const [topic, setTopic] = useState<LeadTopic | null>(null);

  const n = accepted(exams, "exams");
  const v = accepted(price, "price");
  const ready = n > 0 && v > 0;
  const monthly = ready ? Math.round(n * v * 100) / 100 : 0;

  const base = `Quero o estudo de viabilidade de uma ressonância para ${nicheText}.`;
  const whatsappText = (ready ? `${base} Minha conta: ${n.toLocaleString("pt-BR")} exames por mês a ${brl(v)} por exame.` : base).replace(/\u00a0/g, " ");
  const account = ready ? `${n.toLocaleString("pt-BR")} exames por mês a ${brl(v)}`.replace(/\u00a0/g, " ") : "";
  // O título segue no lead e no e-mail para a equipe: com a conta, os números não se perdem se a pessoa não mandar o WhatsApp.
  const title = account ? `Estudo de viabilidade – ${nicheName}: ${account}` : `Estudo de viabilidade – ${nicheName}`;
  const next: LeadTopic = { subject: "comprar", title, whatsappText };

  const examsBad = exams.trim() !== "" && n === 0;
  const priceBad = price.trim() !== "" && v === 0;

  return (
    <div className="viability">
      <div className="viability__fields">
        <div className="viability__field">
          <label htmlFor={`${id}-exams`}>Exames por mês</label>
          <input
            id={`${id}-exams`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={exams}
            aria-invalid={examsBad}
            aria-describedby={examsBad ? `${id}-exams-hint` : undefined}
            onChange={(event) => setExams(event.target.value)}
          />
          {examsBad && (
            <span id={`${id}-exams-hint`} className="viability__hint">
              Digite um número inteiro de 1 a 100.000, como 70 ou 1.200.
            </span>
          )}
        </div>
        <div className="viability__field">
          <label htmlFor={`${id}-price`}>Valor médio por exame (R$)</label>
          <input
            id={`${id}-price`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={price}
            aria-invalid={priceBad}
            aria-describedby={priceBad ? `${id}-price-hint` : undefined}
            onChange={(event) => setPrice(event.target.value)}
          />
          {priceBad && (
            <span id={`${id}-price-hint`} className="viability__hint">
              Digite um valor de R$ 0,01 a R$ 1.000.000, como 900 ou 1.200,50.
            </span>
          )}
        </div>
      </div>

      <div className="viability__result" role="status" aria-live="polite">
        {ready && (
          <dl>
            <div>
              <dt>Receita estimada por mês</dt>
              <dd>{brl(monthly)}</dd>
            </div>
            <div>
              <dt>em 12 meses</dt>
              <dd>{brl(Math.round(monthly * 12 * 100) / 100)}</dd>
            </div>
          </dl>
        )}
      </div>

      <p className="viability__note">{VIABILITY_DISCLAIMER}</p>

      <button type="button" className="button button--primary viability__cta" aria-haspopup="dialog" data-message={whatsappText} data-topic={title} onClick={() => setTopic(next)}>
        Receber o estudo de viabilidade <ArrowRight aria-hidden="true" />
      </button>
      <SiteLeadDialog topic={topic} onClose={() => setTopic(null)} />
    </div>
  );
};

export default ViabilityCalculator;
