import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import SiteLeadDialog, { type LeadTopic } from "@/components/home/SiteLeadDialog";
import "@/styles/viability.css";

const brl = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Texto sempre visível: a conta é do visitante, não uma promessa. */
export const VIABILITY_DISCLAIMER = "Conta com os seus números, não é promessa de resultado. Custos, impostos, financiamento e operação entram no estudo de viabilidade.";

/** Número positivo digitado, ou 0 quando vazio, zero, negativo ou fora do formato. */
const positive = (raw: string, integer: boolean) => {
  if (raw.trim() === "") return 0;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return integer && !Number.isInteger(n) ? 0 : n;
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

  const n = positive(exams, true);
  const v = positive(price, false);
  const ready = n > 0 && v > 0;
  const monthly = ready ? Math.round(n * v * 100) / 100 : 0;

  const base = `Quero o estudo de viabilidade de uma ressonância para ${nicheText}.`;
  const whatsappText = (ready ? `${base} Minha conta: ${n} exames por mês a ${brl(v)} por exame.` : base).replace(/\u00a0/g, " ");
  const next: LeadTopic = { subject: "comprar", title: `Estudo de viabilidade – ${nicheName}`, whatsappText };

  const examsBad = exams.trim() !== "" && n === 0;
  const priceBad = price.trim() !== "" && v === 0;

  return (
    <div className="viability">
      <div className="viability__fields">
        <div className="viability__field">
          <label htmlFor={`${id}-exams`}>Exames por mês</label>
          <input
            id={`${id}-exams`}
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={exams}
            aria-invalid={examsBad}
            aria-describedby={examsBad ? `${id}-exams-hint` : undefined}
            onChange={(event) => setExams(event.target.value)}
          />
          {examsBad && (
            <span id={`${id}-exams-hint`} className="viability__hint">
              Digite um número inteiro maior que zero.
            </span>
          )}
        </div>
        <div className="viability__field">
          <label htmlFor={`${id}-price`}>Valor médio por exame (R$)</label>
          <input
            id={`${id}-price`}
            type="number"
            inputMode="decimal"
            min={0.01}
            step="0.01"
            value={price}
            aria-invalid={priceBad}
            aria-describedby={priceBad ? `${id}-price-hint` : undefined}
            onChange={(event) => setPrice(event.target.value)}
          />
          {priceBad && (
            <span id={`${id}-price-hint`} className="viability__hint">
              Digite um valor maior que zero.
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

      <button type="button" className="button button--primary viability__cta" aria-haspopup="dialog" data-message={whatsappText} onClick={() => setTopic(next)}>
        Receber o estudo de viabilidade <ArrowRight aria-hidden="true" />
      </button>
      <SiteLeadDialog topic={topic} onClose={() => setTopic(null)} />
    </div>
  );
};

export default ViabilityCalculator;
