import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { triage, whatsappHref } from "@/data/home";
import {
  MESSAGE_MAX,
  SITE_LEAD_CONSENT_VERSION,
  SITE_LEAD_HOSTS,
  SUBJECTS,
  phoneDigits,
  whatsappText,
  type SubjectId,
} from "@/server/siteLead";
import { useSite } from "@/components/layout/SiteContext";
import "@/styles/site-lead.css";

/** O que a triagem abre: o assunto do cartão, o título do cartão e a frase pronta de WhatsApp da página. */
export type LeadTopic = { subject: SubjectId; title: string; whatsappText: string };

/** Frase pronta de cada assunto, para quando a pessoa troca o assunto do cartão. */
const defaultOpening = (subject: SubjectId) => triage.find((item) => item.id === subject)?.whatsappText ?? "";

export type SiteLeadOptions = {
  /** Endereço da página: o envio só vale no domínio do site (como a Ouvidoria e o Careverse). */
  hostname?: string;
  fetchImpl?: typeof fetch;
  /** Abre o WhatsApp; nos testes, um espião. */
  go?: (href: string) => void;
};

type FieldName = "name" | "phone" | "email" | "company" | "message" | "consent";
type Errors = Partial<Record<FieldName, string>>;
const ORDER: FieldName[] = ["name", "phone", "email", "company", "message", "consent"];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SEND_TIMEOUT_MS = 8000;

const newKey = () =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
        (Number(c) ^ (Math.floor(Math.random() * 16) >> (Number(c) / 4))).toString(16),
      );

const UTM_KEYS = ["source", "medium", "campaign", "term", "content"] as const;
const readUtm = () => {
  const params = new URLSearchParams(window.location.search);
  return Object.fromEntries(UTM_KEYS.map((key) => [key, params.get(`utm_${key}`)?.slice(0, 200) || null]));
};

function validate(data: FormData): Errors {
  const text = (name: string) => String(data.get(name) ?? "").trim();
  const errors: Errors = {};
  const name = text("name");
  if (name.length < 2) errors.name = "Informe seu nome.";
  const phone = phoneDigits(text("phone")).length;
  if (phone < 10 || phone > 15) errors.phone = "Informe o WhatsApp com DDD, por exemplo (11) 91234-5678.";
  const email = text("email");
  if (!email) errors.email = "Informe seu e-mail.";
  else if (!EMAIL.test(email)) errors.email = "Informe um e-mail válido.";
  if (text("company").length < 2) errors.company = "Informe a empresa ou instituição.";
  if (text("message").length > MESSAGE_MAX) errors.message = `Escreva até ${MESSAGE_MAX} caracteres.`;
  if (!data.get("consent")) errors.consent = "Aceite o uso dos dados para podermos responder.";
  return errors;
}

const Field = ({ id, label, required, hint, error, children }: { id: string; label: string; required?: boolean; hint?: string; error?: string; children: ReactNode }) => (
  <div className={error ? "lead-form__field is-invalid" : "lead-form__field"}>
    <label htmlFor={id}>
      {label}
      {required && <span className="lead-form__required"> (obrigatório)</span>}
    </label>
    {hint && (
      <p id={`${id}-hint`} className="lead-form__hint">
        {hint}
      </p>
    )}
    {children}
    {error && (
      <p id={`${id}-error`} className="lead-form__error">
        {error}
      </p>
    )}
  </div>
);

/**
 * Formulário curto antes do WhatsApp (docs/superpowers/specs/2026-12-16-formulario-de-contato-design.md), usado na janela
 * da triagem (SiteLeadDialog) e aberto na página /contato. "Contatar" valida, grava o lead no HexaOS por /api/site-lead
 * (que também manda uma cópia por e-mail à equipe) e abre o WhatsApp com o resumo, para a conversa já começar com
 * contexto. Se o envio falhar ou demorar, segue para o WhatsApp do mesmo jeito: o contato não se perde. Fora do domínio
 * do site (prévia), não envia: avisa e só abre o WhatsApp.
 *
 * `topic` é o assunto do cartão que abriu a janela; `null` (página aberta) começa em "comprar" com a frase padrão.
 * O tempo de preenchimento conta do primeiro foco num campo e volta a zero depois de gravar.
 */
const SiteLeadForm = ({
  topic,
  beforeGo,
  submitLabel,
  hostname = typeof window === "undefined" ? "" : window.location.hostname,
  fetchImpl = typeof fetch === "undefined" ? undefined : fetch.bind(window),
  go = (href) => window.location.assign(href),
}: SiteLeadOptions & {
  topic: LeadTopic | null;
  /** Chamado depois do envio e antes de abrir o WhatsApp; devolver false cancela (a janela foi fechada). */
  beforeGo?: () => boolean;
  submitLabel?: string;
}) => {
  const enabled = SITE_LEAD_HOSTS.includes(hostname);
  // A política é a do site principal; no domínio do Vet o link já vem completo (legalLinks do site em uso).
  const privacyHref = useSite().legalLinks.find((link) => /privacidade/i.test(link.label))?.href ?? "/politica-de-privacidade";
  const base = useId().replace(/:/g, "");
  const id = (name: string) => `${base}-${name}`;
  const form = useRef<HTMLFormElement>(null);
  const key = useRef(newKey());
  /** Início deste preenchimento (primeiro foco num campo): reabrir por outro cartão não zera, para não descartar um contato real como robô. */
  const openedAt = useRef(0);
  /** Quando o formulário apareceu (ou foi limpo): reserva para envio sem foco antes, como no autopreenchimento. */
  const shownAt = useRef(Date.now());
  const sending = useRef(false);
  const [subject, setSubject] = useState<SubjectId>("comprar");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  // Um cartão novo da triagem escolhe o assunto; o que já foi digitado continua.
  useEffect(() => {
    if (!topic) return;
    setSubject(topic.subject);
    setErrors({});
  }, [topic]);

  const control = (name: FieldName) => ({
    id: id(name),
    name,
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": [name === "message" ? `${id(name)}-hint` : "", errors[name] ? `${id(name)}-error` : ""].filter(Boolean).join(" ") || undefined,
  });

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) return;
    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);
    const first = ORDER.find((name) => found[name]);
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`[name='${first}']`)?.focus();
      return;
    }

    const text = (name: string) => String(data.get(name) ?? "").trim();
    const sameCard = !!topic && subject === topic.subject;
    const cardTitle = sameCard ? topic.title : "";
    const lead = {
      name: text("name"),
      company: text("company"),
      subject,
      message: text("message"),
      topic: cardTitle && cardTitle !== SUBJECTS[subject] ? cardTitle : "",
    };
    const href = whatsappHref(whatsappText(lead, sameCard ? topic.whatsappText : defaultOpening(subject)));
    const startedAt = openedAt.current || shownAt.current;

    sending.current = true;
    setBusy(true);
    let saved = false;
    if (enabled && fetchImpl) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
      try {
        const response = await fetchImpl("/api/site-lead", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            idempotency_key: key.current,
            subject,
            topic: lead.topic,
            name: lead.name,
            phone: text("phone"),
            email: text("email"),
            company: lead.company,
            message: lead.message,
            consent: { accepted: true, version: SITE_LEAD_CONSENT_VERSION, at: new Date().toISOString() },
            page_url: window.location.href.slice(0, 2000),
            utm: readUtm(),
            hp: text("hp"),
            elapsed_ms: Date.now() - startedAt,
          }),
          signal: controller.signal,
        });
        saved = response.ok;
      } catch {
        // Sem rede ou HexaOS lento: o WhatsApp abaixo garante o contato.
      } finally {
        clearTimeout(timer);
      }
    }
    sending.current = false;
    setBusy(false);
    // Fechou enquanto enviava (janela): a pessoa desistiu, então o WhatsApp não abre.
    if (beforeGo && !beforeGo()) return;
    if (saved) {
      // Gravou: limpa o formulário e o próximo contato nesta página é outro lead. Se não gravou, os dados e a
      // chave ficam: voltar do WhatsApp e reenviar não duplica o card.
      key.current = newKey();
      openedAt.current = 0;
      shownAt.current = Date.now();
      form.current?.reset();
    }
    go(href);
  };

  return (
    <>
      {!enabled && (
        <p className="lead-form__preview" role="status">
          Nesta versão de prévia o envio está desativado. O botão só abre o WhatsApp.
        </p>
      )}

      <form
        ref={form}
        className="lead-form"
        noValidate
        onSubmit={onSubmit}
        onFocusCapture={() => {
          if (!openedAt.current) openedAt.current = Date.now();
        }}
      >
        <Field id={id("subject")} label="Assunto" required>
          <select id={id("subject")} name="subject" value={subject} onChange={(event) => setSubject(event.currentTarget.value as SubjectId)}>
            {(Object.keys(SUBJECTS) as SubjectId[]).map((value) => (
              <option key={value} value={value}>
                {SUBJECTS[value]}
              </option>
            ))}
          </select>
        </Field>
        <div className="lead-form__grid">
          <Field id={id("name")} label="Nome" required error={errors.name}>
            <input type="text" {...control("name")} maxLength={80} autoComplete="name" required />
          </Field>
          <Field id={id("phone")} label="WhatsApp com DDD" required error={errors.phone}>
            <input type="tel" {...control("phone")} maxLength={24} autoComplete="tel" inputMode="tel" placeholder="(11) 91234-5678" required />
          </Field>
          <Field id={id("email")} label="E-mail" required error={errors.email}>
            <input type="email" {...control("email")} maxLength={160} autoComplete="email" required />
          </Field>
          <Field id={id("company")} label="Empresa ou instituição" required error={errors.company}>
            <input type="text" {...control("company")} maxLength={140} autoComplete="organization" required />
          </Field>
        </div>
        <Field id={id("message")} label="Mensagem" hint={`Opcional, até ${MESSAGE_MAX} caracteres. Não inclua dados de pacientes.`} error={errors.message}>
          <textarea {...control("message")} rows={3} maxLength={MESSAGE_MAX} placeholder="Equipamento, modelo ou o que está acontecendo" />
        </Field>

        <div className={errors.consent ? "lead-form__consent is-invalid" : "lead-form__consent"}>
          <input type="checkbox" {...control("consent")} value="sim" />
          <label htmlFor={id("consent")}>
            Concordo que a Hexamedical use estes dados para responder ao meu contato, conforme a{" "}
            <a href={privacyHref} target="_blank" rel="noopener noreferrer">
              Política de Privacidade
            </a>
            .
          </label>
          {errors.consent && (
            <p id={`${id("consent")}-error`} className="lead-form__error">
              {errors.consent}
            </p>
          )}
        </div>

        <div className="lead-form__trap" aria-hidden="true">
          <label htmlFor={id("hp")}>Deixe em branco</label>
          <input type="text" id={id("hp")} name="hp" tabIndex={-1} autoComplete="off" />
        </div>

        <button type="submit" className="button button--primary lead-form__submit" disabled={busy}>
          {busy ? "Enviando…" : (submitLabel ?? (enabled ? "Contatar" : "Seguir pelo WhatsApp"))} <ArrowUpRight aria-hidden="true" />
        </button>
      </form>
    </>
  );
};

export default SiteLeadForm;
