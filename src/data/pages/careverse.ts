/**
 * /solucoes/careverse: a landing do Careverse (careverse-site, publicada em /lp/careverse) dentro do cabeçalho e do
 * rodapé do site, com o mesmo desenho, os mesmos textos e o mesmo formulário. O texto da página vive no JSX
 * (CareversePage e CareverseLeadForm), copiado da landing; aqui ficam o SEO, o contato e o contrato do envio.
 * Fonte: careverse-site/index.html, app.js e config.js (cópia do HTML em src/test/fixtures/careverse-landing.html).
 * CT-FFR, estudos de prognóstico e as frases sobre manejo e etapas manuais ficam, como na landing publicada: decisão do
 * Lucas em 2026-12-16, que substitui o bloqueio da revisão de claims (careverse-review) para esta página.
 */

export const careverse = {
  /** "<title> | Hexamedical", como o título da landing. */
  title: "Careverse Digital Heart™",
  description:
    "Conheça o Careverse Digital Heart™ com a Hexamedical: IA para apoiar a análise coronariana da anatomia à função, com revisão médica em um fluxo integrado.",
};

/* ---------- Contato (config.js da landing) ---------- */

/** WhatsApp dedicado à landing Careverse (config.js, informado em 2026-09-23). */
export const CAREVERSE_WHATSAPP = "5511970893608";
export const CAREVERSE_DIRECT_MESSAGE = "Olá! Gostaria de falar com um especialista sobre o Careverse Digital Heart™.";
export const careverseWhatsappUrl = (message: string) => `https://wa.me/${CAREVERSE_WHATSAPP}?text=${encodeURIComponent(message)}`;

/* ---------- Envio do lead (app.js da landing) ---------- */

/**
 * O intermediário da landing na Vercel, que repassa o lead ao HexaOS. Caminho absoluto: o site encaminha /lp/careverse
 * para o projeto da landing (vercel.json), então o pedido sai do mesmo domínio.
 */
export const CAREVERSE_LEAD_ENDPOINT = "/lp/careverse/api/lead";

/**
 * O intermediário só aceita estas origens. Como a Ouvidoria (canSubmitOuvidoria): numa prévia (vercel.app, localhost)
 * o formulário fica visível, mas o envio fica desativado, para nenhum teste criar um lead real.
 */
export const CAREVERSE_LEAD_HOSTS = ["www.hexamedical.com.br", "hexamedical.com.br"];
export const canSubmitCareverseLead = (hostname: string) => CAREVERSE_LEAD_HOSTS.includes(hostname);

export const CAREVERSE_CONSENT_VERSION = "careverse-lead-2026-11";

export const profileOptions = ["Médico(a)", "Gestão de clínica ou hospital", "Equipe técnica / TI", "Outro perfil"] as const;

export const interestOptions = [
  { value: "full", label: "Careverse Digital Heart™ completo" },
  { value: "coronarydoc", label: "CoronaryDoc e score de cálcio" },
  { value: "plaque", label: "Análise de placa" },
  { value: "ctffr", label: "Careverse CT-FFR" },
] as const;

export const leadText = {
  required: "Preencha este campo.",
  phone: "Informe o WhatsApp com DDD.",
  sending: "Enviando…",
  invalid: "Confira os campos destacados e tente de novo.",
  checkField: "Confira este campo.",
  okTitle: "Recebemos seu contato.",
  okText: "A especialista responsável vai falar com você em breve. Se quiser adiantar a conversa, siga pelo WhatsApp com a mensagem abaixo.",
  failTitle: "Não conseguimos registrar agora.",
  failText: "Para não perder o seu contato, siga pelo WhatsApp com a mensagem abaixo.",
  /** Só fora do domínio oficial. */
  previewNotice: "Nesta versão de prévia o envio está desativado.",
  previewWhatsapp: "Falar pelo WhatsApp",
};

export const phoneDigits = (value: unknown) => String(value ?? "").replace(/\D/g, "");
/** WhatsApp com DDD: de 10 a 15 dígitos, como na landing. */
export const validPhone = (value: unknown) => {
  const digits = phoneDigits(value).length;
  return digits >= 10 && digits <= 15;
};

export const newIdempotencyKey = () =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `k-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;
type Campaign = Partial<Record<(typeof CAMPAIGN_KEYS)[number], string>>;

/** Campanha de origem: lida do endereço ao abrir a página e guardada só nesta aba (sessionStorage), como na landing. */
export function readCampaign(search: string): Campaign {
  const params = new URLSearchParams(search);
  let stored: Campaign = {};
  try {
    stored = JSON.parse(sessionStorage.getItem("careverse_campaign") || "{}");
  } catch {
    stored = {};
  }
  const found: Campaign = {};
  for (const key of CAMPAIGN_KEYS) {
    const value = params.get(key) || stored[key];
    if (value) found[key] = String(value).slice(0, 200);
  }
  try {
    sessionStorage.setItem("careverse_campaign", JSON.stringify(found));
  } catch {
    /* aba sem sessionStorage: segue sem guardar */
  }
  return found;
}

export type LeadFields = {
  name: string;
  institution: string;
  profile: string;
  interestKey: string;
  interestLabel: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
  hp: string;
};

/** A mensagem que segue para o WhatsApp, linha por linha como a landing monta. */
export function buildLeadMessage(fields: Pick<LeadFields, "name" | "institution" | "profile" | "interestLabel" | "message">) {
  const extra = fields.message.trim();
  return [
    "Olá, equipe Hexamedical! Gostaria de falar com um especialista sobre o Careverse Digital Heart™.",
    "",
    `Nome: ${fields.name.trim()}`,
    `Instituição: ${fields.institution.trim()}`,
    `Atuação: ${fields.profile}`,
    `Interesse: ${fields.interestLabel}`,
    ...(extra ? ["", extra] : []),
  ].join("\n");
}

/** O corpo do POST, campo a campo e na mesma ordem do app.js da landing. */
export function buildLeadPayload(
  fields: LeadFields,
  context: { idempotencyKey: string; lang: string; pageUrl: string; referrer: string; campaign: Campaign; elapsedMs: number; now?: Date },
) {
  const { campaign } = context;
  return {
    idempotency_key: context.idempotencyKey,
    lang: context.lang || "pt-BR",
    page_url: context.pageUrl.slice(0, 2000),
    referrer: context.referrer.slice(0, 2000),
    name: fields.name.trim(),
    institution: fields.institution.trim(),
    profile: fields.profile,
    interest_key: fields.interestKey,
    interest_label: fields.interestLabel,
    phone: fields.phone.trim(),
    email: fields.email.trim(),
    message: fields.message.trim(),
    consent: { accepted: fields.consent, version: CAREVERSE_CONSENT_VERSION, at: (context.now ?? new Date()).toISOString() },
    utm: {
      source: campaign.utm_source || null,
      medium: campaign.utm_medium || null,
      campaign: campaign.utm_campaign || null,
      term: campaign.utm_term || null,
      content: campaign.utm_content || null,
    },
    click_ids: { gclid: campaign.gclid || null, fbclid: campaign.fbclid || null },
    hp: fields.hp,
    elapsed_ms: context.elapsedMs,
  };
}

/* ---------- Mídia (public/media/careverse, ver SOURCES.md) ---------- */

const MEDIA = "/media/careverse";
export const careverseMedia = {
  heart768: `${MEDIA}/heart-768.webp`,
  heart1536: `${MEDIA}/heart-1536.webp`,
  coronarydoc: `${MEDIA}/coronarydoc.webp`,
  plaque: `${MEDIA}/plaque.webp`,
  ctffr: `${MEDIA}/ct-ffr.webp`,
  coronaryCta: `${MEDIA}/coronary-cta.webp`,
  coronaryTree: `${MEDIA}/coronary-tree.png`,
  hexaLogo: `${MEDIA}/hexa-folder.png`,
  careverseLogo: `${MEDIA}/careverse.png`,
  folder: `${MEDIA}/careverse-coracao-digital.pdf`,
};
