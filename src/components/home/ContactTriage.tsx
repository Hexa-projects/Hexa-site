import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { lifecycle, whatsappHref, type TriagePath } from "@/data/home";
import PageLink from "@/components/page/PageLink";
import "@/styles/triage.css";

const DEFAULT_TITLE = "Fale com a equipe certa";
const DEFAULT_INTRO =
  "Escolha o assunto. A conversa abre no WhatsApp com a mensagem pronta e chega direto à equipe comercial ou técnica.";

/**
 * Um ícone por assunto, no traço laranja do site (viewBox 48, traço 2): a ressonância de frente com a mesa
 * (comprar), a chave de manutenção (manter) e a bobina com o fio enrolado no núcleo (reparar no laboratório).
 * Cada traço tem pathLength 1 para se desenhar quando o cartão entra na tela.
 */
const ICONS: Record<TriagePath["id"], { name: string; shapes: JSX.Element }> = {
  comprar: {
    name: "equipamento",
    shapes: (
      <>
        <rect pathLength={1} x="4" y="7" width="40" height="29" rx="9" />
        <circle pathLength={1} cx="24" cy="21.5" r="10.5" />
        <path pathLength={1} d="M15.5 26h17" />
        <path pathLength={1} d="M13 36v4.5M35 36v4.5M8 40.5h32" />
      </>
    ),
  },
  manter: {
    name: "manutencao",
    shapes: (
      <path
        pathLength={1}
        d="M29.4 12.6a2 2 0 0 0 0 2.8l3.2 3.2a2 2 0 0 0 2.8 0l7.54-7.54a12 12 0 0 1-15.88 15.88l-13.82 13.82a4.24 4.24 0 0 1-6-6l13.82-13.82a12 12 0 0 1 15.88-15.88z"
      />
    ),
  },
  reparar: {
    name: "bobina",
    shapes: (
      <>
        <rect pathLength={1} x="9" y="15" width="30" height="18" rx="4" />
        <path pathLength={1} d="M14 12.5l4 23M21 12.5l4 23M28 12.5l4 23" />
        <path pathLength={1} d="M9 24H3M39 24h6" />
      </>
    ),
  },
};

const stageTitle = (stage: TriagePath["stage"]) => lifecycle.find((item) => item.id === stage)?.title ?? "";

/**
 * H4: contato como triagem. Cada caminho já abre a conversa com o assunto certo.
 * As páginas internas reaproveitam a mesma triagem (PageContact) com título e introdução próprios.
 */
const ContactTriage = ({
  items,
  title = DEFAULT_TITLE,
  intro = DEFAULT_INTRO,
  channelsLink = true,
  channelsHref = "/contato",
}: {
  items: TriagePath[];
  title?: string;
  intro?: string;
  /** Link "Ver todos os canais" (para /contato). Desligado na própria página de contato. */
  channelsLink?: boolean;
  /** Página de contato do site em que a triagem está (a do Vet no site Vet). */
  channelsHref?: string;
}) => {
  const root = useRef<HTMLElement>(null);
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
            <svg className="triage__icon" data-icon={ICONS[item.id].name} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
              {ICONS[item.id].shapes}
            </svg>
            <div className="triage__copy">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <p className="triage__stage">Etapa: {stageTitle(item.stage)}</p>
            </div>
            <div className="triage__actions">
              <a className="button button--primary" href={whatsappHref(item.whatsappText)} target="_blank" rel="noopener noreferrer">
                <span className="sr-only">{item.title}: </span>Conversar pelo WhatsApp <ArrowUpRight aria-hidden="true" />
              </a>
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
    </section>
  );
};

export default ContactTriage;
