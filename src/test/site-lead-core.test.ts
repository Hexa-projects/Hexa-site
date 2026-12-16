import { describe, expect, it } from "vitest";
import {
  SITE_LEAD_CONSENT_VERSION,
  SUBJECTS,
  buildWebhookBody,
  isSilentDrop,
  originAllowed,
  validateSiteLead,
  whatsappText,
} from "@/server/siteLead";

const valid = {
  idempotency_key: "0b4c9a52-4a7e-4a39-9d0b-3a1f6f3f2c11",
  subject: "manter",
  name: "Maria Souza",
  phone: "(11) 98765-4321",
  email: "maria@clinica.com.br",
  company: "Clínica Exemplo",
  message: "Ressonância parada desde ontem.",
  consent: { accepted: true, version: SITE_LEAD_CONSENT_VERSION, at: "2026-12-16T15:00:00.000Z" },
  page_url: "https://www.hexamedical.com.br/contato?utm_source=google",
  utm: { source: "google", medium: "cpc", campaign: null, term: null, content: null },
  hp: "",
  elapsed_ms: 12000,
};

describe("regras do formulário de contato do site", () => {
  it("os três assuntos têm os rótulos da triagem", () => {
    expect(SUBJECTS).toEqual({
      comprar: "Quero um equipamento",
      manter: "Preciso de manutenção",
      reparar: "Tenho uma peça para reparo",
    });
  });

  it("aceita um envio válido e normaliza o WhatsApp para dígitos", () => {
    const result = validateSiteLead(valid);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.phone).toBe("11987654321");
      expect(result.value.name).toBe("Maria Souza");
      expect(result.value.message).toBe("Ressonância parada desde ontem.");
    }
  });

  it("aceita o WhatsApp com +55 e sem mensagem", () => {
    const result = validateSiteLead({ ...valid, phone: "+55 11 98765 4321", message: "" });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.phone).toBe("5511987654321");
  });

  it("aponta cada campo inválido", () => {
    const result = validateSiteLead({
      ...valid,
      subject: "outro",
      name: "M",
      phone: "1234",
      email: "maria@",
      company: "",
      message: "x".repeat(501),
      consent: { accepted: false, version: SITE_LEAD_CONSENT_VERSION, at: "" },
      idempotency_key: "abc",
    });
    expect(result.ok).toBe(false);
    if ("fields" in result) {
      expect(result.fields.sort()).toEqual(["company", "consent", "email", "idempotency_key", "message", "name", "phone", "subject"]);
    }
  });

  it("recusa entrada que não é objeto", () => {
    expect(validateSiteLead(null).ok).toBe(false);
    expect(validateSiteLead("texto").ok).toBe(false);
  });

  it("descarta em silêncio a armadilha preenchida ou o envio rápido demais", () => {
    expect(isSilentDrop(valid)).toBe(false);
    expect(isSilentDrop({ ...valid, hp: "spam" })).toBe(true);
    expect(isSilentDrop({ ...valid, elapsed_ms: 1200 })).toBe(true);
    expect(isSilentDrop({ ...valid, elapsed_ms: "rápido" })).toBe(true);
  });

  it("monta o corpo da entrada site_form da meta-lead-webhook", () => {
    const result = validateSiteLead(valid);
    if (!result.ok) throw new Error("deveria ser válido");
    const body = buildWebhookBody(result.value, { site: "hexamedical", now: "2026-12-16T15:00:12.000Z" });
    expect(body).toEqual({
      external_id: "site-contato-0b4c9a52-4a7e-4a39-9d0b-3a1f6f3f2c11",
      full_name: "Maria Souza",
      whatsapp: "11987654321",
      email: "maria@clinica.com.br",
      empresa: "Clínica Exemplo",
      objetivo: "Preciso de manutenção",
      mensagem: "Ressonância parada desde ontem.",
      form_name: "site-contato",
      page_url: "https://www.hexamedical.com.br/contato?utm_source=google",
      consentimento_lgpd_versao: SITE_LEAD_CONSENT_VERSION,
      consentimento_lgpd_em: "2026-12-16T15:00:00.000Z",
      utm_source: "google",
      utm_medium: "cpc",
      created_at: "2026-12-16T15:00:12.000Z",
    });
    const vet = buildWebhookBody(result.value, { site: "vet", now: "2026-12-16T15:00:12.000Z" });
    expect(vet.external_id).toBe("site-vet-contato-0b4c9a52-4a7e-4a39-9d0b-3a1f6f3f2c11");
    expect(vet.form_name).toBe("site-vet-contato");
  });

  it("o texto do WhatsApp resume o formulário, com e sem mensagem", () => {
    const result = validateSiteLead(valid);
    if (!result.ok) throw new Error("deveria ser válido");
    expect(whatsappText(result.value)).toBe(
      "Olá! Sou Maria Souza (Clínica Exemplo). Assunto: Preciso de manutenção. Ressonância parada desde ontem. (Enviei meus dados pelo site.)",
    );
    expect(whatsappText({ ...result.value, message: "" })).toBe(
      "Olá! Sou Maria Souza (Clínica Exemplo). Assunto: Preciso de manutenção. (Enviei meus dados pelo site.)",
    );
  });

  it("o título próprio do cartão (ex.: o produto da página) vai como contexto e no WhatsApp", () => {
    const result = validateSiteLead({ ...valid, subject: "comprar", topic: "Quero a Magnifico Open", message: "" });
    if (!result.ok) throw new Error("deveria ser válido");
    expect(result.value.topic).toBe("Quero a Magnifico Open");
    expect(buildWebhookBody(result.value, { site: "hexamedical", now: "x" })).toMatchObject({
      objetivo: "Quero um equipamento",
      contexto: "Quero a Magnifico Open",
    });
    expect(whatsappText(result.value)).toBe(
      "Olá! Sou Maria Souza (Clínica Exemplo). Assunto: Quero a Magnifico Open. (Enviei meus dados pelo site.)",
    );
    expect(whatsappText(result.value, "Olá! Quero saber mais sobre o Magnifico Open.")).toBe(
      "Olá! Quero saber mais sobre o Magnifico Open. Sou Maria Souza (Clínica Exemplo). (Enviei meus dados pelo site.)",
    );
    const same = validateSiteLead({ ...valid, topic: "Preciso de manutenção" });
    if (!same.ok) throw new Error("deveria ser válido");
    expect(same.value.topic).toBe("");
    expect(buildWebhookBody(same.value, { site: "hexamedical", now: "x" })).not.toHaveProperty("contexto");
  });

  it("só aceita as origens do site; local só fora de produção", () => {
    expect(originAllowed("https://www.hexamedical.com.br", "production")).toBe(true);
    expect(originAllowed("https://hexamedical.com.br", "production")).toBe(true);
    expect(originAllowed("https://vet.hexamedical.com.br", "production")).toBe(true);
    expect(originAllowed("https://hexa-site-abc.vercel.app", "preview")).toBe(false);
    expect(originAllowed("https://evil.example", "production")).toBe(false);
    expect(originAllowed("", "production")).toBe(false);
    expect(originAllowed("http://localhost:5173", "development")).toBe(true);
    expect(originAllowed("http://localhost:5173", "production")).toBe(false);
  });
});
