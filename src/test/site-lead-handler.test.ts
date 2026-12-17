import { describe, expect, it, vi } from "vitest";
import { handleSiteLead, type LeadRequest } from "@/server/siteLeadHandler";
import { SITE_LEAD_CONSENT_VERSION } from "@/server/siteLead";

const env = {
  HEXAOS_SITE_LEAD_ENDPOINT: "https://hexaos.example/functions/v1/meta-lead-webhook",
  HEXAOS_SITE_LEAD_SECRET: "segredo-de-teste",
  VERCEL_ENV: "production",
};

const lead = {
  idempotency_key: "0b4c9a52-4a7e-4a39-9d0b-3a1f6f3f2c11",
  subject: "comprar",
  name: "Maria Souza",
  phone: "11987654321",
  email: "maria@clinica.com.br",
  company: "Clínica Exemplo",
  message: "",
  consent: { accepted: true, version: SITE_LEAD_CONSENT_VERSION, at: "2026-12-16T15:00:00.000Z" },
  page_url: "https://www.hexamedical.com.br/contato",
  hp: "",
  elapsed_ms: 9000,
};

function fakeRes() {
  const res = {
    statusCode: 0,
    body: undefined as unknown,
    headers: {} as Record<string, string>,
    ended: false,
    status(code: number) {
      res.statusCode = code;
      return res;
    },
    json(body: unknown) {
      res.body = body;
      res.ended = true;
      return res;
    },
    setHeader(name: string, value: string) {
      res.headers[name.toLowerCase()] = value;
    },
    end() {
      res.ended = true;
      return res;
    },
  };
  return res;
}

const req = (over: Partial<LeadRequest> = {}): LeadRequest => ({
  method: "POST",
  headers: { origin: "https://www.hexamedical.com.br", "content-type": "application/json" },
  body: lead,
  ...over,
});

const okFetch = () => vi.fn(async () => new Response(JSON.stringify({ ok: true, deal_id: "x" }), { status: 201 }));

describe("/api/site-lead", () => {
  it("recusa origem fora do site", async () => {
    const res = fakeRes();
    const fetchImpl = okFetch();
    await handleSiteLead(req({ headers: { origin: "https://hexa-site-x.vercel.app" } }), res, { env, fetchImpl });
    expect(res.statusCode).toBe(403);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("responde ao preflight e recusa outros métodos", async () => {
    const pre = fakeRes();
    await handleSiteLead(req({ method: "OPTIONS" }), pre, { env, fetchImpl: okFetch() });
    expect(pre.statusCode).toBe(204);
    expect(pre.headers["access-control-allow-origin"]).toBe("https://www.hexamedical.com.br");
    const get = fakeRes();
    await handleSiteLead(req({ method: "GET" }), get, { env, fetchImpl: okFetch() });
    expect(get.statusCode).toBe(405);
  });

  it("sem configuração responde 500 sem chamar o HexaOS", async () => {
    const res = fakeRes();
    const fetchImpl = okFetch();
    await handleSiteLead(req(), res, { env: { VERCEL_ENV: "production" }, fetchImpl });
    expect(res.statusCode).toBe(500);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("recusa JSON inválido e corpo grande demais", async () => {
    const bad = fakeRes();
    await handleSiteLead(req({ body: "{oops" }), bad, { env, fetchImpl: okFetch() });
    expect(bad.statusCode).toBe(400);
    const big = fakeRes();
    await handleSiteLead(req({ body: { ...lead, message: "x".repeat(20000) } }), big, { env, fetchImpl: okFetch() });
    expect(big.statusCode).toBe(413);
  });

  it("aponta os campos inválidos com 422", async () => {
    const res = fakeRes();
    const fetchImpl = okFetch();
    await handleSiteLead(req({ body: { ...lead, email: "x" } }), res, { env, fetchImpl });
    expect(res.statusCode).toBe(422);
    expect(res.body).toEqual({ ok: false, error: "invalid", fields: ["email"] });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("descarta robô em silêncio", async () => {
    const res = fakeRes();
    const fetchImpl = okFetch();
    await handleSiteLead(req({ body: { ...lead, hp: "spam" } }), res, { env, fetchImpl });
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true, status: "accepted" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("repassa à meta-lead-webhook com o segredo no cabeçalho", async () => {
    const res = fakeRes();
    const fetchImpl = okFetch();
    await handleSiteLead(req({ body: JSON.stringify(lead) }), res, { env, fetchImpl, now: () => "2026-12-16T15:00:12.000Z" });
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(env.HEXAOS_SITE_LEAD_ENDPOINT);
    expect((init.headers as Record<string, string>)["x-hexaos-webhook-secret"]).toBe("segredo-de-teste");
    const sent = JSON.parse(String(init.body));
    expect(sent).toMatchObject({
      external_id: "site-contato-0b4c9a52-4a7e-4a39-9d0b-3a1f6f3f2c11",
      full_name: "Maria Souza",
      whatsapp: "11987654321",
      objetivo: "Quero um equipamento",
      form_name: "site-contato",
      created_at: "2026-12-16T15:00:12.000Z",
    });
    expect(sent).not.toHaveProperty("mensagem");
  });

  it("no Vet usa o formulário site-vet-contato", async () => {
    const res = fakeRes();
    const fetchImpl = okFetch();
    await handleSiteLead(req({ headers: { origin: "https://vet.hexamedical.com.br" } }), res, { env, fetchImpl });
    const sent = JSON.parse(String((fetchImpl.mock.calls[0] as unknown as [string, RequestInit])[1].body));
    expect(sent.form_name).toBe("site-vet-contato");
  });

  it("erro do HexaOS ou da rede vira 502 sem detalhes", async () => {
    const upstream = fakeRes();
    await handleSiteLead(req(), upstream, { env, fetchImpl: vi.fn(async () => new Response("{}", { status: 500 })) });
    expect(upstream.statusCode).toBe(502);
    expect(upstream.body).toEqual({ ok: false, error: "upstream" });
    const network = fakeRes();
    await handleSiteLead(req(), network, {
      env,
      fetchImpl: vi.fn(async () => {
        throw new Error("rede");
      }),
    });
    expect(network.statusCode).toBe(502);
  });
});
