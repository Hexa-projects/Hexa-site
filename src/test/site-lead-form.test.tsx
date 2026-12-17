import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { ComponentProps } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContactTriage from "@/components/home/ContactTriage";
import SiteLeadForm from "@/components/home/SiteLeadForm";
import { triage, whatsappHref } from "@/data/home";
import { SITE_LEAD_CONSENT_VERSION } from "@/server/siteLead";

type Options = { hostname?: string; fetchImpl?: typeof fetch; go?: (href: string) => void; items?: typeof triage };

function setup({ hostname = "www.hexamedical.com.br", fetchImpl, go = vi.fn(), items = triage }: Options = {}) {
  const send = fetchImpl ?? vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
  render(
    <MemoryRouter>
      <ContactTriage items={items} leadOptions={{ hostname, fetchImpl: send, go }} />
    </MemoryRouter>,
  );
  return { send: send as ReturnType<typeof vi.fn>, go };
}

const openFor = (title: string) => {
  const row = screen.getByRole("heading", { name: title }).closest("li") as HTMLElement;
  fireEvent.click(within(row).getByRole("button", { name: /Falar com a equipe/ }));
  return screen.getByRole("dialog", { name: "Fale com a equipe" });
};

const fill = (dialog: HTMLElement, values: Partial<Record<"Nome" | "WhatsApp com DDD" | "E-mail" | "Empresa ou instituição" | "Mensagem", string>>) => {
  for (const [label, value] of Object.entries(values)) {
    fireEvent.change(within(dialog).getByLabelText(new RegExp(`^${label}`)), { target: { value } });
  }
};

const complete = (dialog: HTMLElement) => {
  fill(dialog, {
    Nome: "Maria Souza",
    "WhatsApp com DDD": "(11) 98765-4321",
    "E-mail": "maria@clinica.com.br",
    "Empresa ou instituição": "Clínica Exemplo",
    Mensagem: "Ressonância parada desde ontem.",
  });
  fireEvent.click(within(dialog).getByRole("checkbox"));
};

describe("formulário de contato da triagem", () => {
  afterEach(() => vi.restoreAllMocks());

  it("cada assunto abre o formulário com o assunto marcado, sem link direto para o WhatsApp", () => {
    setup();
    for (const path of triage) {
      const row = screen.getByRole("heading", { name: path.title }).closest("li") as HTMLElement;
      expect(within(row).queryByRole("link", { name: /WhatsApp/ })).toBeNull();
    }
    const dialog = openFor("Preciso de manutenção");
    expect(within(dialog).getByLabelText(/^Assunto/)).toHaveValue("manter");
    expect(within(dialog).getByText(/não inclua dados de pacientes/i)).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: "Política de Privacidade" })).toHaveAttribute("href", "/politica-de-privacidade");
  });

  it("aponta os campos obrigatórios e não envia", () => {
    const { send, go } = setup();
    const dialog = openFor("Quero um equipamento");
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    for (const label of ["Nome", "WhatsApp com DDD", "E-mail", "Empresa ou instituição"]) {
      expect(within(dialog).getByLabelText(new RegExp(`^${label}`))).toHaveAttribute("aria-invalid", "true");
    }
    expect(within(dialog).getByText(/Aceite o uso dos dados/)).toBeInTheDocument();
    expect(send).not.toHaveBeenCalled();
    expect(go).not.toHaveBeenCalled();
  });

  it("recusa WhatsApp curto e e-mail inválido", () => {
    const { send } = setup();
    const dialog = openFor("Quero um equipamento");
    complete(dialog);
    fill(dialog, { "WhatsApp com DDD": "9876-5432", "E-mail": "maria@" });
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    expect(within(dialog).getByLabelText(/^WhatsApp com DDD/)).toHaveAttribute("aria-invalid", "true");
    expect(within(dialog).getByLabelText(/^E-mail/)).toHaveAttribute("aria-invalid", "true");
    expect(send).not.toHaveBeenCalled();
  });

  it("envia para /api/site-lead e depois abre o WhatsApp com o resumo", async () => {
    const { send, go } = setup();
    const dialog = openFor("Preciso de manutenção");
    complete(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    expect(send).toHaveBeenCalledTimes(1);
    const [url, init] = send.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/site-lead");
    const body = JSON.parse(String(init.body));
    expect(body).toMatchObject({
      subject: "manter",
      name: "Maria Souza",
      phone: "(11) 98765-4321",
      email: "maria@clinica.com.br",
      company: "Clínica Exemplo",
      message: "Ressonância parada desde ontem.",
      hp: "",
      consent: { accepted: true, version: SITE_LEAD_CONSENT_VERSION },
    });
    expect(body.idempotency_key).toMatch(/^[0-9a-f-]{36}$/);
    expect(typeof body.elapsed_ms).toBe("number");
    expect(go).toHaveBeenCalledWith(
      whatsappHref(`${triage[1].whatsappText} Sou Maria Souza (Clínica Exemplo). Ressonância parada desde ontem. (Enviei meus dados pelo site.)`),
    );
  });

  it("um segundo clique enquanto envia não manda de novo", async () => {
    let release: (value: Response) => void = () => {};
    const fetchImpl = vi.fn(() => new Promise<Response>((resolve) => (release = resolve)));
    const { go } = setup({ fetchImpl: fetchImpl as unknown as typeof fetch });
    const dialog = openFor("Quero um equipamento");
    complete(dialog);
    const button = within(dialog).getByRole("button", { name: /Contatar/ });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    release(new Response("{}", { status: 200 }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
  });

  it("se o envio falhar, segue para o WhatsApp do mesmo jeito", async () => {
    const { go } = setup({ fetchImpl: vi.fn(async () => new Response("{}", { status: 502 })) as unknown as typeof fetch });
    const dialog = openFor("Tenho uma peça para reparo");
    complete(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    expect(String((go as ReturnType<typeof vi.fn>).mock.calls[0][0]).startsWith(whatsappHref(triage[2].whatsappText))).toBe(true);
  });

  it("o título próprio do cartão vai junto como contexto", async () => {
    const items = [{ ...triage[0], title: "Quero a Magnifico Open", whatsappText: "Olá! Quero saber mais sobre o Magnifico Open." }, triage[1], triage[2]];
    const { send, go } = setup({ items });
    const dialog = openFor("Quero a Magnifico Open");
    complete(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    expect(JSON.parse(String((send.mock.calls[0] as [string, RequestInit])[1].body)).topic).toBe("Quero a Magnifico Open");
    expect(String((go as ReturnType<typeof vi.fn>).mock.calls[0][0]).startsWith(whatsappHref("Olá! Quero saber mais sobre o Magnifico Open. Sou Maria"))).toBe(true);
  });

  it("trocar o assunto usa a frase pronta do novo assunto", async () => {
    const items = [{ ...triage[0], title: "Quero a Magnifico Open", whatsappText: "Olá! Quero saber mais sobre o Magnifico Open." }, triage[1], triage[2]];
    const { send, go } = setup({ items });
    const dialog = openFor("Quero a Magnifico Open");
    complete(dialog);
    fireEvent.change(within(dialog).getByLabelText(/^Assunto/), { target: { value: "manter" } });
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    const body = JSON.parse(String((send.mock.calls[0] as [string, RequestInit])[1].body));
    expect(body).toMatchObject({ subject: "manter", topic: "" });
    expect(String((go as ReturnType<typeof vi.fn>).mock.calls[0][0]).startsWith(whatsappHref(triage[1].whatsappText))).toBe(true);
  });

  it("na prévia não envia: avisa e segue para o WhatsApp", async () => {
    const { send, go } = setup({ hostname: "hexa-site-abc.vercel.app" });
    const dialog = openFor("Quero um equipamento");
    expect(within(dialog).getByText(/prévia/i)).toBeInTheDocument();
    complete(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: /Seguir pelo WhatsApp/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    expect(send).not.toHaveBeenCalled();
  });

  it("depois de gravar, fecha e limpa o formulário; o próximo envio é outro lead", async () => {
    const { send, go } = setup();
    let dialog = openFor("Quero um equipamento");
    complete(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.body.style.overflow).toBe("");
    dialog = openFor("Quero um equipamento");
    expect(within(dialog).getByLabelText(/^Nome/)).toHaveValue("");
    complete(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(2));
    const keys = send.mock.calls.map((call) => JSON.parse(String((call as [string, RequestInit])[1].body)).idempotency_key);
    expect(new Set(keys).size).toBe(2);
  });

  it("se não gravou, mantém os dados e a chave: reenviar ao voltar do WhatsApp não duplica", async () => {
    const fetchImpl = vi.fn(async () => new Response("{}", { status: 502 }));
    const { go } = setup({ fetchImpl: fetchImpl as unknown as typeof fetch });
    let dialog = openFor("Quero um equipamento");
    complete(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    dialog = openFor("Quero um equipamento");
    expect(within(dialog).getByLabelText(/^Nome/)).toHaveValue("Maria Souza");
    expect(within(dialog).getByRole("checkbox")).toBeChecked();
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(2));
    const keys = fetchImpl.mock.calls.map((call) => JSON.parse(String((call as unknown as [string, RequestInit])[1].body)).idempotency_key);
    expect(keys[0]).toBe(keys[1]);
  });

  it("reabrir por outro cartão não zera o tempo de preenchimento", async () => {
    const now = vi.spyOn(Date, "now").mockReturnValue(1_000_000);
    const { send, go } = setup();
    let dialog = openFor("Quero um equipamento");
    complete(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: "Fechar" }));
    now.mockReturnValue(1_060_000);
    dialog = openFor("Preciso de manutenção");
    now.mockReturnValue(1_061_000);
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    expect(JSON.parse(String((send.mock.calls[0] as [string, RequestInit])[1].body)).elapsed_ms).toBe(61_000);
  });

  it("fechar durante o envio não abre o WhatsApp", async () => {
    let release: (value: Response) => void = () => {};
    const fetchImpl = vi.fn(() => new Promise<Response>((resolve) => (release = resolve)));
    const { go } = setup({ fetchImpl: fetchImpl as unknown as typeof fetch });
    const dialog = openFor("Quero um equipamento");
    complete(dialog);
    fireEvent.click(within(dialog).getByRole("button", { name: /Contatar/ }));
    fireEvent.click(within(dialog).getByRole("button", { name: "Fechar" }));
    release(new Response("{}", { status: 200 }));
    await waitFor(() => expect(fetchImpl).toHaveBeenCalledTimes(1));
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(go).not.toHaveBeenCalled();
  });

  it("a página volta a rolar se a triagem sair da tela com o formulário aberto", () => {
    const { unmount } = render(
      <MemoryRouter>
        <ContactTriage items={triage} leadOptions={{ hostname: "www.hexamedical.com.br", go: vi.fn() }} />
      </MemoryRouter>,
    );
    openFor("Quero um equipamento");
    expect(document.body.style.overflow).toBe("hidden");
    unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("fechar e abrir com outro assunto troca o assunto e mantém o que já foi digitado", () => {
    setup();
    let dialog = openFor("Quero um equipamento");
    fill(dialog, { Nome: "Maria Souza" });
    fireEvent.click(within(dialog).getByRole("button", { name: "Fechar" }));
    dialog = openFor("Tenho uma peça para reparo");
    expect(within(dialog).getByLabelText(/^Assunto/)).toHaveValue("reparar");
    expect(within(dialog).getByLabelText(/^Nome/)).toHaveValue("Maria Souza");
  });
});

describe("formulário aberto (página de contato)", () => {
  afterEach(() => vi.restoreAllMocks());

  const renderForm = (props: Partial<ComponentProps<typeof SiteLeadForm>> = {}) => {
    const send = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const go = vi.fn();
    const view = render(
      <MemoryRouter>
        <SiteLeadForm topic={null} hostname="www.hexamedical.com.br" fetchImpl={send as unknown as typeof fetch} go={go} {...props} />
      </MemoryRouter>,
    );
    return { send, go, form: view.container.querySelector("form") as HTMLElement, ...view };
  };

  it("começa no assunto comprar e envia com a frase de abertura padrão do assunto", async () => {
    const { send, go, form } = renderForm();
    expect(within(form).getByLabelText(/^Assunto/)).toHaveValue("comprar");
    complete(form);
    fireEvent.click(within(form).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    const body = JSON.parse(String((send.mock.calls[0] as unknown as [string, RequestInit])[1].body));
    expect(body).toMatchObject({ subject: "comprar", topic: "" });
    expect(go).toHaveBeenCalledWith(
      whatsappHref(`${triage[0].whatsappText} Sou Maria Souza (Clínica Exemplo). Ressonância parada desde ontem. (Enviei meus dados pelo site.)`),
    );
    // Depois de gravar, o formulário aberto é limpo para o próximo contato.
    expect(within(form).getByLabelText(/^Nome/)).toHaveValue("");
  });

  it("beforeGo devolvendo false cancela o WhatsApp", async () => {
    const beforeGo = vi.fn(() => false);
    const { send, go, form } = renderForm({ beforeGo });
    complete(form);
    fireEvent.click(within(form).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(beforeGo).toHaveBeenCalledTimes(1));
    expect(send).toHaveBeenCalledTimes(1);
    expect(go).not.toHaveBeenCalled();
  });

  it("sem nenhum foco antes (autopreenchimento), o tempo conta de quando o formulário apareceu", async () => {
    const now = vi.spyOn(Date, "now").mockReturnValue(5_000_000);
    const { send, go, form } = renderForm();
    now.mockReturnValue(5_020_000);
    complete(form);
    fireEvent.click(within(form).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    expect(JSON.parse(String((send.mock.calls[0] as unknown as [string, RequestInit])[1].body)).elapsed_ms).toBe(20_000);
  });

  it("o tempo de preenchimento conta do primeiro foco num campo e volta a zero depois de gravar", async () => {
    const now = vi.spyOn(Date, "now").mockReturnValue(5_000_000);
    const { send, go, form } = renderForm();
    now.mockReturnValue(9_000_000);
    fireEvent.focus(within(form).getByLabelText(/^Nome/));
    now.mockReturnValue(9_010_000);
    complete(form);
    fireEvent.click(within(form).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(1));
    expect(JSON.parse(String((send.mock.calls[0] as unknown as [string, RequestInit])[1].body)).elapsed_ms).toBe(10_000);
    // Novo preenchimento: a contagem recomeça no próximo foco.
    now.mockReturnValue(9_100_000);
    fireEvent.focus(within(form).getByLabelText(/^Nome/));
    now.mockReturnValue(9_105_000);
    complete(form);
    fireEvent.click(within(form).getByRole("button", { name: /Contatar/ }));
    await waitFor(() => expect(go).toHaveBeenCalledTimes(2));
    expect(JSON.parse(String((send.mock.calls[1] as unknown as [string, RequestInit])[1].body)).elapsed_ms).toBe(5_000);
  });

  it("o formulário aberto e o da janela, na mesma tela, não repetem id", () => {
    render(
      <MemoryRouter>
        <SiteLeadForm topic={null} hostname="www.hexamedical.com.br" />
        <ContactTriage items={triage} leadOptions={{ hostname: "www.hexamedical.com.br" }} />
      </MemoryRouter>,
    );
    const ids = Array.from(document.querySelectorAll("[id]")).map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
    const forms = Array.from(document.querySelectorAll("form"));
    expect(forms).toHaveLength(2);
    for (const form of forms) {
      for (const label of Array.from(form.querySelectorAll("label[for]"))) {
        expect(form.querySelector(`#${label.getAttribute("for")}`)).not.toBeNull();
      }
    }
  });
});
