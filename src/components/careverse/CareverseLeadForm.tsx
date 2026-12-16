import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type FormEvent, type MouseEvent } from "react";
import {
  CAREVERSE_DIRECT_MESSAGE,
  CAREVERSE_LEAD_ENDPOINT,
  buildLeadMessage,
  buildLeadPayload,
  canSubmitCareverseLead,
  careverseWhatsappUrl,
  interestOptions,
  leadText,
  newIdempotencyKey,
  profileOptions,
  readCampaign,
  validPhone,
} from "@/data/pages/careverse";

export type CareverseLeadFormHandle = {
  /** Os links "Fale com um especialista" de cada solução: volta ao formulário com o interesse já escolhido. */
  prefill: (interest?: string) => void;
};

type Props = {
  /** Abre o aviso de privacidade (o diálogo fica na página). */
  onPrivacy: (opener: HTMLElement) => void;
  /** Para os testes; por padrão, o endereço do navegador. */
  hostname?: string;
};

type Result = { ok: boolean; message: string };

const prefersReduced = () => typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * O formulário de demonstração da landing (careverse-site/app.js): mesmos campos, validação, mensagens e o mesmo
 * corpo JSON, enviado a /lp/careverse/api/lead. Fora do domínio oficial o envio fica desativado, com um aviso curto
 * e o WhatsApp direto da landing.
 */
const CareverseLeadForm = forwardRef<CareverseLeadFormHandle, Props>(({ onPrivacy, hostname = window.location.hostname }, ref) => {
  const enabled = canSubmitCareverseLead(hostname);
  const formRef = useRef<HTMLFormElement>(null);
  const readyRef = useRef<HTMLDivElement>(null);
  const openedAt = useRef(Date.now());
  const idempotencyKey = useRef(newIdempotencyKey());
  const campaign = useRef<ReturnType<typeof readCampaign>>({});
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    campaign.current = readCampaign(window.location.search);
  }, []);

  // A confirmação recebe o foco e entra na tela, como na landing.
  useEffect(() => {
    if (!result) return;
    const panel = readyRef.current;
    panel?.focus({ preventScroll: true });
    panel?.scrollIntoView?.({ block: "start", behavior: prefersReduced() ? "auto" : "smooth" });
  }, [result]);

  const field = (name: string) => formRef.current?.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;

  useImperativeHandle(ref, () => ({
    prefill: (interest) => {
      setResult(null);
      const select = field("interest");
      if (interest && select) select.value = interest;
    },
  }));

  const clearValidity = (event: FormEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => event.currentTarget.setCustomValidity("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!enabled || !form || busy) return;
    for (const name of ["name", "institution"]) {
      const input = field(name) as HTMLInputElement;
      input.setCustomValidity(input.value.trim() ? "" : leadText.required);
    }
    const phone = field("phone") as HTMLInputElement;
    phone.setCustomValidity(validPhone(phone.value) ? "" : leadText.phone);
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const interest = field("interest") as HTMLSelectElement;
    const fields = {
      name: String(data.get("name") ?? ""),
      institution: String(data.get("institution") ?? ""),
      profile: String(data.get("profile") ?? ""),
      interestKey: String(data.get("interest") ?? ""),
      interestLabel: interest.options[interest.selectedIndex]?.text ?? "",
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: (field("consent") as HTMLInputElement).checked,
      hp: String(data.get("website") ?? ""),
    };
    const message = buildLeadMessage(fields);
    const payload = buildLeadPayload(fields, {
      idempotencyKey: idempotencyKey.current,
      lang: document.documentElement.lang,
      pageUrl: window.location.href,
      referrer: document.referrer,
      campaign: campaign.current,
      elapsedMs: Date.now() - openedAt.current,
    });

    setBusy(true);
    setStatus(leadText.sending);
    let ok = false;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      const response = await fetch(CAREVERSE_LEAD_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timer);
      const body = (await response.json().catch(() => ({}))) as { ok?: boolean; fields?: string[] };
      if (response.status === 422) {
        setStatus(leadText.invalid);
        for (const name of body.fields ?? []) field(name)?.setCustomValidity?.(leadText.checkField);
        form.reportValidity();
        setBusy(false);
        return;
      }
      ok = response.ok && body.ok === true;
    } catch {
      ok = false;
    }
    setBusy(false);
    setStatus("");
    setResult({ ok, message });
  };

  const again = () => {
    formRef.current?.reset();
    idempotencyKey.current = newIdempotencyKey();
    setResult(null);
    requestAnimationFrame(() => (field("name") as HTMLInputElement | null)?.focus({ preventScroll: true }));
  };

  const privacy = (event: MouseEvent<HTMLButtonElement>) => onPrivacy(event.currentTarget);

  return (
    <>
      <form id="cv-demo-form" ref={formRef} onSubmit={onSubmit} hidden={!!result}>
        <h3>Fale com um especialista.</h3>
        <p>Deixe seus dados e a especialista responsável entra em contato. Depois, se quiser, você também pode seguir pelo WhatsApp.</p>
        {!enabled && (
          <p className="cv-form-preview" role="note">
            {leadText.previewNotice}{" "}
            <a href={careverseWhatsappUrl(CAREVERSE_DIRECT_MESSAGE)} target="_blank" rel="noopener noreferrer">
              {leadText.previewWhatsapp} <span aria-hidden="true">↗</span>
            </a>
          </p>
        )}
        <div className="cv-form-row">
          <label>
            Seu nome <span aria-hidden="true">*</span>
            <input name="name" autoComplete="name" placeholder="Como podemos chamar você?" required maxLength={80} onInput={clearValidity} />
          </label>
        </div>
        <label>
          Clínica ou instituição <span aria-hidden="true">*</span>
          <input name="institution" autoComplete="organization" placeholder="Nome da sua instituição" required maxLength={140} onInput={clearValidity} />
        </label>
        <div className="cv-form-row cv-two-fields">
          <label>
            WhatsApp <span aria-hidden="true">*</span>
            <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(11) 90000-0000" required maxLength={24} onInput={clearValidity} />
          </label>
          <label>
            E-mail profissional <span className="cv-optional">(opcional)</span>
            <input name="email" type="email" autoComplete="email" placeholder="voce@instituicao.com.br" maxLength={160} onInput={clearValidity} />
          </label>
        </div>
        <div className="cv-form-row cv-two-fields">
          <label>
            Sua atuação <span aria-hidden="true">*</span>
            <select name="profile" required defaultValue="" onInput={clearValidity}>
              <option value="" disabled>
                Selecione sua atuação
              </option>
              {profileOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label>
            Seu interesse <span aria-hidden="true">*</span>
            <select name="interest" required defaultValue="" onInput={clearValidity}>
              <option value="" disabled>
                Selecione seu interesse
              </option>
              {interestOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Mensagem <span className="cv-optional">(opcional)</span>
          <textarea name="message" rows={3} maxLength={500} placeholder="Conte rapidamente sobre o seu serviço. Não inclua dados de pacientes." />
        </label>
        <div className="cv-hp-field" aria-hidden="true">
          <label>
            Não preencha
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="cv-consent">
          <input type="checkbox" name="consent" required />
          <span>
            Autorizo a Hexamedical a usar estes dados para contato comercial sobre o Careverse, conforme o{" "}
            <button className="cv-inline-button" type="button" onClick={privacy}>
              aviso de privacidade
            </button>
            . *
          </span>
        </label>
        <p className="cv-form-privacy">Os campos com * são obrigatórios. Não inclua dados de pacientes.</p>
        <button className="cv-button cv-button-full" type="submit" disabled={busy || !enabled} data-preview={enabled ? undefined : ""}>
          Enviar contato <span aria-hidden="true">↗</span>
        </button>
        <p className="cv-form-status" role="status" aria-live="polite">
          {status}
        </p>
      </form>
      <div id="cv-message-ready" ref={readyRef} className="cv-message-ready" hidden={!result} tabIndex={-1}>
        <span className="cv-ready-symbol" aria-hidden="true">
          ✓
        </span>
        <h3 id="cv-ready-title">{result && !result.ok ? leadText.failTitle : leadText.okTitle}</h3>
        <p id="cv-ready-text">{result && !result.ok ? leadText.failText : leadText.okText}</p>
        <pre id="cv-message-preview">{result?.message ?? ""}</pre>
        <a id="cv-send-whatsapp" className="cv-button cv-button-full" href={result ? careverseWhatsappUrl(result.message) : undefined} target="_blank" rel="noopener noreferrer">
          Continuar pelo WhatsApp <span aria-hidden="true">↗</span>
        </a>
        <button id="cv-edit-message" type="button" className="cv-inline-button" onClick={again}>
          Enviar outro contato
        </button>
      </div>
    </>
  );
});
CareverseLeadForm.displayName = "CareverseLeadForm";

export default CareverseLeadForm;
