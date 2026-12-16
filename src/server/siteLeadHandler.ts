/**
 * /api/site-lead (função da Vercel): recebe o formulário de contato do site e repassa à entrada `site_form`
 * da meta-lead-webhook do HexaOS. Guarda o segredo no servidor (variáveis HEXAOS_SITE_LEAD_ENDPOINT e
 * HEXAOS_SITE_LEAD_SECRET). Nos logs não vão nome, telefone nem e-mail.
 */
import {
  MAX_BODY_BYTES,
  buildWebhookBody,
  isSilentDrop,
  originAllowed,
  siteFromOrigin,
  validateSiteLead,
} from "./siteLead.js";

export type LeadRequest = {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
};

export type LeadResponse = {
  status(code: number): LeadResponse;
  json(body: unknown): unknown;
  setHeader(name: string, value: string): unknown;
  end(): unknown;
};

type Env = Record<string, string | undefined>;
type Fetch = (url: string, init: RequestInit) => Promise<Response>;

const header = (headers: LeadRequest["headers"], name: string) => {
  const value = headers[name] ?? headers[name.toLowerCase()];
  return String(Array.isArray(value) ? value[0] : value ?? "");
};

const UPSTREAM_TIMEOUT_MS = 12000;

/** Corte do pedido ao HexaOS (AbortController: AbortSignal.timeout não existe em todo ambiente, nem no jsdom). */
function timeoutSignal(ms: number) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return { signal: controller.signal, clear: () => clearTimeout(timer) };
}

export async function handleSiteLead(
  req: LeadRequest,
  res: LeadResponse,
  { env = {}, fetchImpl = fetch, now = () => new Date().toISOString() }: { env?: Env; fetchImpl?: Fetch; now?: () => string } = {},
) {
  const origin = header(req.headers, "origin");
  if (!originAllowed(origin, env.VERCEL_ENV)) return res.status(403).json({ ok: false, error: "forbidden" });
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "method" });

  const endpoint = env.HEXAOS_SITE_LEAD_ENDPOINT;
  const secret = env.HEXAOS_SITE_LEAD_SECRET;
  if (!endpoint || !secret) {
    console.error("site-lead: integração sem configuração");
    return res.status(500).json({ ok: false, error: "server" });
  }

  let body = req.body;
  if (typeof body === "string") {
    if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) return res.status(413).json({ ok: false, error: "too_large" });
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "json" });
    }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return res.status(400).json({ ok: false, error: "json" });
  if (new TextEncoder().encode(JSON.stringify(body)).byteLength > MAX_BODY_BYTES) {
    return res.status(413).json({ ok: false, error: "too_large" });
  }

  if (isSilentDrop(body)) return res.status(200).json({ ok: true, status: "accepted" });
  const result = validateSiteLead(body);
  // "in" e não "!result.ok": o projeto roda sem strictNullChecks, e aí o TypeScript não estreita pelo booleano.
  if ("fields" in result) return res.status(422).json({ ok: false, error: "invalid", fields: result.fields });

  const forward = buildWebhookBody(result.value, { site: siteFromOrigin(origin), now: now() });
  const timeout = timeoutSignal(UPSTREAM_TIMEOUT_MS);
  try {
    const upstream = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", "x-hexaos-webhook-secret": secret },
      body: JSON.stringify(forward),
      signal: timeout.signal,
    });
    if (!upstream.ok) {
      console.error("site-lead: HexaOS recusou", upstream.status);
      return res.status(502).json({ ok: false, error: "upstream" });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("site-lead: falha ao chamar o HexaOS", error instanceof Error ? error.name : "erro");
    return res.status(502).json({ ok: false, error: "upstream" });
  } finally {
    timeout.clear();
  }
}
