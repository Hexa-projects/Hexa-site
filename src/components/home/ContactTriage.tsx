import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { lifecycle, type TriagePath } from "@/data/home";
import PageLink from "@/components/page/PageLink";
import SiteLeadDialog, { type LeadTopic, type SiteLeadOptions } from "@/components/home/SiteLeadDialog";
import "@/styles/triage.css";

const DEFAULT_TITLE = "Fale com a equipe certa";
const DEFAULT_INTRO =
  "Escolha o assunto e deixe seus dados. Em seguida a conversa abre no WhatsApp com o resumo pronto e chega direto à equipe comercial ou técnica.";

/**
 * Um ícone por assunto, numa placa laranja clara (viewBox 48, traço 2,4): a ressonância de lado com a mesa entrando
 * no túnel (comprar), a chave de manutenção (manter) e a bobina, com o fio enrolado no núcleo (reparar no laboratório).
 * Cada traço tem pathLength 1 para se desenhar quando o cartão entra na tela.
 */
const ICONS: Record<TriagePath["id"], { name: string; shapes: JSX.Element }> = {
  comprar: {
    name: "equipamento",
    shapes: (
      <>
        <circle pathLength={1} cx="18" cy="21" r="14" />
        <circle pathLength={1} cx="18" cy="21" r="6" />
        <path pathLength={1} d="M14 24.5h29.5v4H14" />
        <path pathLength={1} d="M37 28.5V40M18 35v5M6 40h38" />
      </>
    ),
  },
  manter: {
    name: "manutencao",
    shapes: (
      <path
        pathLength={1}
        d="M30.4 11.6a2 2 0 0 0 0 2.8l3.2 3.2a2 2 0 0 0 2.8 0l6.6-6.6a11 11 0 0 1-14.55 14.55L15.8 38.2a3.9 3.9 0 0 1-5.5-5.5l12.65-12.65A11 11 0 0 1 37.5 5.5z"
      />
    ),
  },
  reparar: {
    name: "bobina",
    shapes: (
      <>
        <ellipse pathLength={1} cx="12" cy="24" rx="4.5" ry="11" />
        <path pathLength={1} d="M12 13h22M12 35h22" />
        <path pathLength={1} d="M34 13c2.5 0 4.5 4.9 4.5 11S36.5 35 34 35" />
        <path pathLength={1} d="M18.5 13c2.5 0 4.5 4.9 4.5 11s-2 11-4.5 11M25.5 13c2.5 0 4.5 4.9 4.5 11s-2 11-4.5 11" />
        <path pathLength={1} d="M38.5 24H45M3 24h4.5" />
      </>
    ),
  },
};

const stageTitle = (stage: TriagePath["stage"]) => lifecycle.find((item) => item.id === stage)?.title ?? "";

/**
 * H4: contato como triagem. Cada caminho abre o formulário curto com o assunto certo (SiteLeadDialog), que grava o
 * contato no HexaOS e segue para o WhatsApp com o resumo.
 * As páginas internas reaproveitam a mesma triagem (PageContact) com título e introdução próprios.
 */
const ContactTriage = ({
  items,
  title = DEFAULT_TITLE,
  intro = DEFAULT_INTRO,
  channelsLink = true,
  channelsHref = "/contato",
  leadOptions,
}: {
  items: TriagePath[];
  title?: string;
  intro?: string;
  /** Link "Ver todos os canais" (para /contato). Desligado na própria página de contato. */
  channelsLink?: boolean;
  /** Página de contato do site em que a triagem está (a do Vet no site Vet). */
  channelsHref?: string;
  /** Endereço, envio e abertura do WhatsApp do formulário; existe para os testes. */
  leadOptions?: SiteLeadOptions;
}) => {
  const root = useRef<HTMLElement>(null);
  const [topic, setTopic] = useState<LeadTopic | null>(null);
  const [shown, setShown] = useState<ReadonlySet<string>>(new Set());

  // O ícone de cada linha se desenha uma vez, ao entrar na tela; sem IntersectionObserver, já nasce pronto.
  useEffect(() => {
    const rows = Array.from(root.current?.querySelectorAll<HTMLElement>(".triage__row") ?? []);
    const ids = rows.map((row) => row.dataset.path ?? "");
    if (typeof IntersectionObserver === "undefined") {
      setShown(new Set(ids));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.filter((entry) => entry.isIntersecting).map((entry) => (entry.target as HTMLElement).dataset.path ?? "");
        if (!entered.length) return;
        entries.filter((entry) => entry.isIntersecting).forEach((entry) => observer.unobserve(entry.target));
        setShown((current) => new Set([...current, ...entered]));
      },
      { threshold: 0.6 },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={root} id="contato" className="triage" aria-labelledby="triage-title">
      <div className="triage__head">
        <h2 id="triage-title" data-reveal="title">
          {title}
        </h2>
        <p>{intro}</p>
      </div>

      <ul className="triage__list">
        {items.map((item) => (
          <li key={item.id} className={shown.has(item.id) ? "triage__row is-in" : "triage__row"} data-path={item.id}>
            <span className="triage__badge">
              <svg className="triage__icon" data-icon={ICONS[item.id].name} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
                {ICONS[item.id].shapes}
              </svg>
            </span>
            <div className="triage__copy">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <p className="triage__stage">Etapa: {stageTitle(item.stage)}</p>
            </div>
            <div className="triage__actions">
              <button
                type="button"
                className="button button--primary"
                aria-haspopup="dialog"
                data-message={item.whatsappText}
                onClick={() => setTopic({ subject: item.id, title: item.title, whatsappText: item.whatsappText })}
              >
                <span className="sr-only">{item.title}: </span>Falar com a equipe <ArrowRight aria-hidden="true" />
              </button>
              <PageLink className="text-link" href={item.href}>
                {item.linkLabel} <ArrowRight aria-hidden="true" />
              </PageLink>
            </div>
          </li>
        ))}
      </ul>

      {channelsLink && (
        <p className="triage__channels">
          Prefere e-mail?{" "}
          <PageLink href={channelsHref}>
            Ver todos os canais <ArrowRight aria-hidden="true" />
          </PageLink>
        </p>
      )}

      <SiteLeadDialog topic={topic} onClose={() => setTopic(null)} {...leadOptions} />
    </section>
  );
};

export default ContactTriage;
