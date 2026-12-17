/**
 * Regras do formulário de contato do site (desenho em docs/superpowers/specs/2026-12-16-formulario-de-contato-design.md).
 * Módulo puro, sem dependências: o formulário (navegador) e a função da Vercel (api/site-lead.ts) usam as mesmas regras.
 * O lead vai para a entrada `site_form` da meta-lead-webhook do HexaOS, que cria o card no Funil de Marketing
 * (fonte "Site"). Os nomes de campo do corpo são os que essa função já reconhece.
 */

export const SUBJECTS = {
  comprar: "Quero um equipamento",
  manter: "Preciso de manutenção",
  reparar: "Tenho uma peça para reparo",
} as const;

export type SubjectId = keyof typeof SUBJECTS;

/** Versão do texto de consentimento mostrado no formulário; muda quando o texto mudar. */
export const SITE_LEAD_CONSENT_VERSION = "site-contato-2026-12";

/** Abaixo disso o envio é de robô: descartado em silêncio. */
export const MIN_ELAPSED_MS = 3000;
export const MAX_BODY_BYTES = 16 * 1024;
export const MESSAGE_MAX = 500;

type Utm = { source: string | null; medium: string | null; campaign: string | null; term: string | null; content: string | null };

/** O que o formulário manda para /api/site-lead. */
export type SiteLeadInput = {
  idempotency_key: string;
  subject: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  message?: string;
  /** Título do cartão da triagem quando a página tem um próprio (ex.: o produto da página). */
  topic?: string;
  consent: { accepted: boolean; version: string; at: string };
  page_url?: string;
  utm?: Partial<Utm>;
  hp?: string;
  elapsed_ms?: number;
};

export type SiteLead = {
  idempotencyKey: string;
  subject: SubjectId;
  name: string;
  phone: string;
  email: string;
  company: string;
  message: string;
  topic: string;
  consentVersion: string;
  consentAt: string;
  pageUrl: string;
  utm: Utm;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value);
const text = (value: unknown) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");
const optional = (value: unknown, max: number) => {
  const clean = text(value).slice(0, max);
  return clean || null;
};

/** O título do cartão só vale quando acrescenta algo ao rótulo do assunto. */
const subjectTopic = (subject: SubjectId, topic: unknown) => {
  const clean = text(topic).slice(0, 160);
  return clean && clean !== SUBJECTS[subject] ? clean : "";
};

export const phoneDigits = (value: unknown) => String(value ?? "").replace(/\D/g, "");

/** Valida e limpa o envio. `fields` lista os campos recusados, com os nomes da entrada. */
export function validateSiteLead(input: unknown): { ok: true; value: SiteLead } | { ok: false; fields: string[] } {
  if (!isRecord(input)) return { ok: false, fields: ["body"] };
  const fields: string[] = [];
  const key = text(input.idempotency_key);
  if (!UUID.test(key)) fields.push("idempotency_key");
  const subject = text(input.subject);
  if (!Object.prototype.hasOwnProperty.call(SUBJECTS, subject)) fields.push("subject");
  const name = text(input.name);
  if (name.length < 2 || name.length > 80) fields.push("name");
  const phone = phoneDigits(input.phone);
  if (phone.length < 10 || phone.length > 15) fields.push("phone");
  const email = text(input.email).toLowerCase();
  if (!EMAIL.test(email) || email.length > 160) fields.push("email");
  const company = text(input.company);
  if (company.length < 2 || company.length > 140) fields.push("company");
  // A mensagem mantém as quebras de linha que a pessoa digitou; só as pontas são aparadas.
  const message = typeof input.message === "string" ? input.message.trim() : "";
  if (message.length > MESSAGE_MAX) fields.push("message");
  const consent = isRecord(input.consent) ? input.consent : {};
  if (consent.accepted !== true || text(consent.version) !== SITE_LEAD_CONSENT_VERSION) fields.push("consent");
  if (fields.length) return { ok: false, fields };

  const utm = isRecord(input.utm) ? input.utm : {};
  return {
    ok: true,
    value: {
      idempotencyKey: key.toLowerCase(),
      subject: subject as SubjectId,
      name,
      phone,
      email,
      company,
      message,
      topic: subjectTopic(subject as SubjectId, input.topic),
      consentVersion: SITE_LEAD_CONSENT_VERSION,
      consentAt: optional(consent.at, 40) ?? "",
      pageUrl: optional(input.page_url, 2000) ?? "",
      utm: {
        source: optional(utm.source, 120),
        medium: optional(utm.medium, 120),
        campaign: optional(utm.campaign, 200),
        term: optional(utm.term, 200),
        content: optional(utm.content, 200),
      },
    },
  };
}

/** Armadilha preenchida ou envio rápido demais: responder que deu certo, sem repassar. */
export function isSilentDrop(input: unknown): boolean {
  if (!isRecord(input)) return false;
  if (text(input.hp)) return true;
  return typeof input.elapsed_ms !== "number" || input.elapsed_ms < MIN_ELAPSED_MS;
}

/** Corpo para a meta-lead-webhook (entrada site_form): campo vazio não vai. */
export function buildWebhookBody(lead: SiteLead, { site, now }: { site: "hexamedical" | "vet"; now: string }) {
  const form = site === "vet" ? "site-vet-contato" : "site-contato";
  const body: Record<string, unknown> = {
    external_id: `${form}-${lead.idempotencyKey}`,
    full_name: lead.name,
    whatsapp: lead.phone,
    email: lead.email,
    empresa: lead.company,
    objetivo: SUBJECTS[lead.subject],
    mensagem: lead.message,
    contexto: lead.topic,
    form_name: form,
    page_url: lead.pageUrl,
    // Campos simples: a ingestão do HexaOS só guarda valores escalares nos campos personalizados do card.
    consentimento_lgpd_versao: lead.consentVersion,
    consentimento_lgpd_em: lead.consentAt,
    utm_source: lead.utm.source,
    utm_medium: lead.utm.medium,
    utm_campaign: lead.utm.campaign,
    utm_term: lead.utm.term,
    utm_content: lead.utm.content,
    created_at: now,
  };
  return Object.fromEntries(Object.entries(body).filter(([, value]) => value !== null && value !== ""));
}

/** Corpo para a função site-contact-email do HexaOS: a cópia do contato vai por e-mail para contato@. */
export function buildContactEmailBody(lead: SiteLead) {
  return {
    assunto: SUBJECTS[lead.subject],
    nome: lead.name,
    empresa: lead.company,
    whatsapp: lead.phone,
    email: lead.email,
    mensagem: lead.message,
    contexto: lead.topic,
    pagina: lead.pageUrl,
  };
}

/**
 * Primeira mensagem no WhatsApp: a Melissa lê o contexto mesmo sem a integração CRM → SDR.
 * `opening` é a frase pronta da página (ex.: "Olá! Quero saber mais sobre o Magnifico Open."); sem ela, o assunto.
 */
export function whatsappText(lead: Pick<SiteLead, "name" | "company" | "subject" | "message" | "topic">, opening?: string): string {
  const message = lead.message.replace(/\s+/g, " ").trim();
  const subject = (lead.topic || SUBJECTS[lead.subject]).replace(/[.!?]+$/, "");
  const intro = opening?.trim()
    ? [opening.trim(), `Sou ${lead.name} (${lead.company}).`]
    : [`Olá! Sou ${lead.name} (${lead.company}).`, `Assunto: ${subject}.`];
  return [...intro, message, "(Enviei meus dados pelo site.)"].filter(Boolean).join(" ");
}

export const SITE_LEAD_HOSTS = ["www.hexamedical.com.br", "hexamedical.com.br", "vet.hexamedical.com.br"];
const LOCAL_ORIGIN = /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/;

/** Origem do pedido em /api/site-lead: os domínios do site; local só fora de produção. */
export function originAllowed(origin: string, vercelEnv: string | undefined): boolean {
  if (!origin) return false;
  if (SITE_LEAD_HOSTS.some((host) => origin === `https://${host}`)) return true;
  return vercelEnv !== "production" && LOCAL_ORIGIN.test(origin);
}

export const siteFromOrigin = (origin: string): "hexamedical" | "vet" => (origin.includes("://vet.") ? "vet" : "hexamedical");
