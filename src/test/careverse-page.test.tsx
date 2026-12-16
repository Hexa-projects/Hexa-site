import fs from "node:fs";
import path from "node:path";
import postcss, { type AtRule } from "postcss";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "@/App";
import CareversePage from "@/pages/solucoes/CareversePage";
import CareverseLeadForm from "@/components/careverse/CareverseLeadForm";
import {
  CAREVERSE_DIRECT_MESSAGE,
  CAREVERSE_LEAD_ENDPOINT,
  CAREVERSE_WHATSAPP,
  canSubmitCareverseLead,
  careverse,
} from "@/data/pages/careverse";

/**
 * /solucoes/careverse é a landing do Careverse (/lp/careverse, careverse-site) dentro do cabeçalho e do rodapé do site:
 * mesmo desenho, mesmos textos, mesmas seções e o mesmo formulário de demonstração (POST para /lp/careverse/api/lead).
 * A fonte é a cópia versionada da landing em src/test/fixtures/careverse-landing.html.
 */

const ROUTE = "/solucoes/careverse";
const ROOT = process.cwd();
const LANDING = path.join(ROOT, "src", "test", "fixtures", "careverse-landing.html");
const MEDIA_DIR = path.join(ROOT, "public", "media", "careverse");
const CSS_FILE = path.join(ROOT, "src", "styles", "careverse-landing.css");
const PREVIEW_NOTICE = /Nesta versão de prévia o envio está desativado/;

const landingHtml = () => fs.readFileSync(LANDING, "utf8");
/** Só o conteúdo da landing: o <main> e os dois diálogos (sem o cabeçalho, o rodapé e a barra móvel dela). */
const landingContent = () => {
  const html = landingHtml();
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const dialogs = html.slice(html.indexOf('<dialog id="privacy-dialog"'), html.lastIndexOf("</dialog>"));
  return `${main}\n${dialogs}`;
};
const normalize = (text: string) => text.replace(/\s+/g, " ").trim();
const decode = (text: string) =>
  text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
/** Cada trecho de texto entre tags, como a pessoa lê. */
const landingChunks = () =>
  landingContent()
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .split(/<[^>]+>/)
    .map((chunk) => normalize(decode(chunk)))
    .filter(Boolean);

const renderPage = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[ROUTE]}>
        <CareversePage />
      </MemoryRouter>
    </HelmetProvider>,
  );

const landingRoot = (container: HTMLElement) => container.querySelector(".cv-landing") as HTMLElement;

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  window.sessionStorage.clear();
});

describe("Careverse: a landing dentro do site", () => {
  it("tem um único h1, o da landing", () => {
    renderPage();
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent("Um novo olhar para cada coração");
  });

  it("tem as seções da landing, com os mesmos ids para as âncoras", () => {
    const { container } = renderPage();
    const root = landingRoot(container);
    for (const id of ["inicio", "visao", "solucoes", "anatomia", "placa", "funcao", "fluxo", "evidencias", "parceria", "duvidas", "demonstracao"]) {
      expect(root.querySelector(`#${id}`), id).not.toBeNull();
    }
    // Toda âncora interna aponta para algo que existe na página.
    for (const link of root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      const id = link.getAttribute("href")!.slice(1);
      expect(root.querySelector(`[id="${id}"]`), id).not.toBeNull();
    }
  });

  it("mostra todo o texto da landing, sem inventar títulos", () => {
    const { container } = renderPage();
    const root = landingRoot(container);
    const text = normalize(root.textContent ?? "");
    const missing = landingChunks().filter((chunk) => !text.includes(chunk));
    expect(missing).toEqual([]);
    // Os títulos são os mesmos, na mesma ordem.
    const landingHeadings = [...landingContent().matchAll(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/g)].map(([, level, inner]) => `${level} ${normalize(decode(inner.replace(/<br>/g, " ").replace(/<[^>]+>/g, "")))}`);
    const pageHeadings = Array.from(root.querySelectorAll("h1, h2, h3")).map((h) => `${h.tagName[1]} ${normalize((h as HTMLElement).innerHTML.replace(/<br>/g, " ").replace(/<[^>]+>/g, ""))}`);
    expect(pageHeadings.map(decode)).toEqual(landingHeadings);
  });

  it("mantém a ressalva regulatória do rodapé da landing", () => {
    const { container } = renderPage();
    const footer = /<div class="footer-bottom">[\s\S]*?<p>([\s\S]*?)<\/p>/.exec(landingHtml())?.[1];
    expect(footer).toBeTruthy();
    expect(normalize(landingRoot(container).textContent ?? "")).toContain(normalize(decode(footer!)));
  });

  it("cita os mesmos estudos, com os mesmos links e na mesma ordem", () => {
    const { container } = renderPage();
    const evidence = landingRoot(container).querySelector("#evidencias") as HTMLElement;
    const hrefs = Array.from(evidence.querySelectorAll<HTMLAnchorElement>("a.cv-publication")).map((a) => a.getAttribute("href"));
    const landingHrefs = [...landingContent().matchAll(/<a class="publication" href="([^"]+)"/g)].map((m) => m[1]);
    expect(hrefs).toEqual(landingHrefs);
    for (const link of evidence.querySelectorAll("a.cv-publication")) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    const pdf = within(evidence).getByRole("link", { name: /Baixar folder \(PDF\)/ });
    expect(pdf).toHaveAttribute("href", "/media/careverse/careverse-coracao-digital.pdf");
    expect(pdf).toHaveAttribute("download", "Careverse-Hexamedical-Coracao-Digital.pdf");
  });

  it("usa só a mídia copiada para /media/careverse, com alt, largura e altura", () => {
    const { container } = renderPage();
    const images = Array.from(landingRoot(container).querySelectorAll("img"));
    expect(images.length).toBeGreaterThanOrEqual(15);
    for (const img of images) {
      const src = img.getAttribute("src") ?? "";
      expect(src.startsWith("/media/careverse/"), src).toBe(true);
      expect(fs.existsSync(path.join(MEDIA_DIR, src.replace("/media/careverse/", ""))), src).toBe(true);
      expect(img.getAttribute("alt"), src).toBeTruthy();
      expect(Number(img.getAttribute("width")), src).toBeGreaterThan(0);
      expect(Number(img.getAttribute("height")), src).toBeGreaterThan(0);
    }
    const hero = landingRoot(container).querySelector(".cv-hero-art") as HTMLImageElement;
    expect(hero.getAttribute("srcset")).toBe("/media/careverse/heart-768.webp 768w, /media/careverse/heart-1536.webp 1536w");
    expect(hero.getAttribute("sizes")).toBe("(max-width: 850px) 160vw, 100vw");
    const sources = fs.readFileSync(path.join(MEDIA_DIR, "SOURCES.md"), "utf8");
    for (const file of fs.readdirSync(MEDIA_DIR).filter((name) => name !== "SOURCES.md")) {
      expect(sources.includes(`\`${file}\``), file).toBe(true);
    }
  });

  it("o link de interesse de cada solução já escolhe o interesse no formulário", () => {
    const { container } = renderPage();
    const root = landingRoot(container);
    const select = root.querySelector<HTMLSelectElement>('select[name="interest"]')!;
    const link = within(root.querySelector("#placa") as HTMLElement).getByRole("link", { name: "Fale com um especialista" });
    fireEvent.click(link);
    expect(select.value).toBe("plaque");
  });
});

describe("Careverse: formulário de demonstração", () => {
  const fill = async (user: ReturnType<typeof userEvent.setup>, phone = "(11) 98888-7777") => {
    await user.type(screen.getByLabelText(/Seu nome/), "  Ana Souza ");
    await user.type(screen.getByLabelText(/Clínica ou instituição/), "Clínica Exemplo");
    await user.type(screen.getByLabelText(/WhatsApp/), phone);
    await user.type(screen.getByLabelText(/E-mail profissional/), "ana@exemplo.com.br");
    await user.selectOptions(screen.getByLabelText(/Sua atuação/), "Médico(a)");
    await user.selectOptions(screen.getByLabelText(/Seu interesse/), "ctffr");
    await user.type(screen.getByLabelText(/Mensagem/), "Serviço com dois tomógrafos.");
    await user.click(screen.getByRole("checkbox", { name: /Autorizo a Hexamedical/ }));
  };

  const renderForm = (hostname?: string) =>
    render(
      <MemoryRouter initialEntries={[ROUTE]}>
        <CareverseLeadForm hostname={hostname} onPrivacy={() => {}} />
      </MemoryRouter>,
    );

  it("tem os campos da landing, com rótulo, e as mesmas opções", () => {
    renderForm("www.hexamedical.com.br");
    expect(screen.getByRole("heading", { level: 3, name: "Fale com um especialista." })).toBeInTheDocument();
    expect(screen.getByLabelText(/Seu nome/)).toHaveAttribute("name", "name");
    expect(screen.getByLabelText(/Clínica ou instituição/)).toHaveAttribute("name", "institution");
    expect(screen.getByLabelText(/WhatsApp/)).toHaveAttribute("type", "tel");
    expect(screen.getByLabelText(/E-mail profissional/)).toHaveAttribute("type", "email");
    expect(screen.getByLabelText(/Mensagem/)).toHaveAttribute("maxlength", "500");
    const profile = screen.getByLabelText(/Sua atuação/) as HTMLSelectElement;
    expect(Array.from(profile.options).map((o) => o.text)).toEqual(["Selecione sua atuação", "Médico(a)", "Gestão de clínica ou hospital", "Equipe técnica / TI", "Outro perfil"]);
    const interest = screen.getByLabelText(/Seu interesse/) as HTMLSelectElement;
    expect(Array.from(interest.options).map((o) => [o.value, o.text])).toEqual([
      ["", "Selecione seu interesse"],
      ["full", "Careverse Digital Heart™ completo"],
      ["coronarydoc", "CoronaryDoc e score de cálcio"],
      ["plaque", "Análise de placa"],
      ["ctffr", "Careverse CT-FFR"],
    ]);
    expect(screen.getByRole("checkbox", { name: /Autorizo a Hexamedical/ })).toBeRequired();
    // Armadilha para robôs, fora da leitura.
    expect(document.querySelector('input[name="website"]')).toHaveAttribute("tabindex", "-1");
  });

  it("só envia no domínio oficial", () => {
    expect(canSubmitCareverseLead("www.hexamedical.com.br")).toBe(true);
    expect(canSubmitCareverseLead("hexamedical.com.br")).toBe(true);
    for (const host of ["localhost", "127.0.0.1", "hexamedical-site-redesign.vercel.app", "hexamedical.com.br.evil.com", "staging.hexamedical.com.br", ""]) {
      expect(canSubmitCareverseLead(host), host).toBe(false);
    }
  });

  it("fora do domínio oficial (no jsdom, localhost) mostra o aviso, desativa o envio e não chama a rede", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const { container } = renderPage();
    const root = landingRoot(container);
    expect(within(root).getByText(PREVIEW_NOTICE)).toBeInTheDocument();
    const submit = within(root).getByRole("button", { name: /Enviar contato/ });
    expect(submit).toBeDisabled();
    // O WhatsApp direto segue disponível, com o número e a mensagem da landing.
    const direct = within(root).getByRole("link", { name: /WhatsApp/ });
    expect(direct).toHaveAttribute("href", `https://wa.me/${CAREVERSE_WHATSAPP}?text=${encodeURIComponent(CAREVERSE_DIRECT_MESSAGE)}`);
    fireEvent.submit(root.querySelector("form")!);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("no domínio oficial envia o POST JSON da landing para /lp/careverse/api/lead", async () => {
    window.history.replaceState({}, "", "/solucoes/careverse?utm_source=google&utm_campaign=cv&gclid=abc");
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200, headers: { "content-type": "application/json" } }));
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    renderForm("www.hexamedical.com.br");
    expect(screen.queryByText(PREVIEW_NOTICE)).toBeNull();
    await fill(user);
    await user.click(screen.getByRole("button", { name: /Enviar contato/ }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(CAREVERSE_LEAD_ENDPOINT).toBe("/lp/careverse/api/lead");
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("/lp/careverse/api/lead");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ "content-type": "application/json" });
    const body = JSON.parse(String(init.body));
    expect(Object.keys(body)).toEqual([
      "idempotency_key", "lang", "page_url", "referrer", "name", "institution", "profile", "interest_key", "interest_label",
      "phone", "email", "message", "consent", "utm", "click_ids", "hp", "elapsed_ms",
    ]);
    expect(body).toMatchObject({
      lang: "pt-BR",
      page_url: window.location.href,
      name: "Ana Souza",
      institution: "Clínica Exemplo",
      profile: "Médico(a)",
      interest_key: "ctffr",
      interest_label: "Careverse CT-FFR",
      phone: "(11) 98888-7777",
      email: "ana@exemplo.com.br",
      message: "Serviço com dois tomógrafos.",
      utm: { source: "google", medium: null, campaign: "cv", term: null, content: null },
      click_ids: { gclid: "abc", fbclid: null },
      hp: "",
    });
    expect(body.consent).toMatchObject({ accepted: true, version: "careverse-lead-2026-11" });
    expect(new Date(body.consent.at).toString()).not.toBe("Invalid Date");
    expect(typeof body.idempotency_key).toBe("string");
    expect(body.idempotency_key.length).toBeGreaterThan(8);
    expect(body.elapsed_ms).toBeGreaterThanOrEqual(0);

    // Resposta ok: a confirmação da landing, com a mensagem pronta para seguir no WhatsApp.
    expect(await screen.findByRole("heading", { name: "Recebemos seu contato." })).toBeInTheDocument();
    const message = [
      "Olá, equipe Hexamedical! Gostaria de falar com um especialista sobre o Careverse Digital Heart™.",
      "",
      "Nome: Ana Souza",
      "Instituição: Clínica Exemplo",
      "Atuação: Médico(a)",
      "Interesse: Careverse CT-FFR",
      "",
      "Serviço com dois tomógrafos.",
    ].join("\n");
    expect(screen.getByRole("link", { name: /Continuar pelo WhatsApp/ })).toHaveAttribute("href", `https://wa.me/${CAREVERSE_WHATSAPP}?text=${encodeURIComponent(message)}`);
    window.history.replaceState({}, "", "/");
  });

  it("se o envio falha, oferece o WhatsApp para não perder o contato", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("rede"); }));
    const user = userEvent.setup();
    renderForm("hexamedical.com.br");
    await fill(user);
    await user.click(screen.getByRole("button", { name: /Enviar contato/ }));
    expect(await screen.findByRole("heading", { name: "Não conseguimos registrar agora." })).toBeInTheDocument();
    expect(screen.getByText("Para não perder o seu contato, siga pelo WhatsApp com a mensagem abaixo.")).toBeInTheDocument();
  });

  it("valida o WhatsApp com DDD antes de enviar", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    renderForm("www.hexamedical.com.br");
    await fill(user, "1234");
    await user.click(screen.getByRole("button", { name: /Enviar contato/ }));
    expect((screen.getByLabelText(/WhatsApp/) as HTMLInputElement).validationMessage).toBe("Informe o WhatsApp com DDD.");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("Careverse: CSS isolado", () => {
  it("todo seletor do CSS da landing começa em .cv-landing", () => {
    const ast = postcss.parse(fs.readFileSync(CSS_FILE, "utf8"));
    const offenders: string[] = [];
    let rules = 0;
    ast.walkRules((rule) => {
      const parent = rule.parent as AtRule | undefined;
      if (parent?.type === "atrule" && /keyframes$/.test(parent.name)) return;
      rules++;
      for (const selector of rule.selectors) if (!selector.trim().startsWith(".cv-landing")) offenders.push(selector);
    });
    expect(rules).toBeGreaterThan(200);
    expect(offenders).toEqual([]);
    // Só @font-face, @keyframes e @media; fontes com nome próprio, servidas de /media/careverse.
    ast.walkAtRules((at) => expect(["font-face", "keyframes", "media"], at.name).toContain(at.name));
    const families: string[] = [];
    ast.walkAtRules("font-face", (at) => {
      at.walkDecls("font-family", (decl) => {
        families.push(decl.value);
      });
    });
    expect(families).toEqual(['"CV Manrope"', '"CV Mono"']);
    ast.walkDecls((decl) => {
      for (const [, url] of decl.value.matchAll(/url\(["']?([^"')]+)/g)) {
        expect(url.startsWith("/media/careverse/"), url).toBe(true);
        expect(fs.existsSync(path.join(ROOT, "public", url)), url).toBe(true);
      }
    });
  });

  it("o CSS só desce com a página (pacote sob demanda)", () => {
    const page = fs.readFileSync(path.join(ROOT, "src/pages/solucoes/CareversePage.tsx"), "utf8");
    expect(page).toContain('import "@/styles/careverse-landing.css"');
    for (const file of ["src/main.tsx", "src/App.tsx", "src/index.css", "src/components/page/PageShell.tsx"]) {
      expect(fs.readFileSync(path.join(ROOT, file), "utf8"), file).not.toContain("careverse-landing");
    }
  });
});

describe("Careverse: rota no site", () => {
  it("/solucoes/careverse abre a landing com o cabeçalho, o rodapé e o título do site", async () => {
    window.history.pushState({}, "", ROUTE);
    render(<App />);
    expect(await screen.findByRole("heading", { level: 1, name: "Um novo olhar para cada coração" }, { timeout: 8000 })).toBeInTheDocument();
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(document.querySelector(".page .cv-landing")).not.toBeNull();
    await waitFor(() => expect(document.title).toBe(`${careverse.title} | Hexamedical`));
    expect(careverse.title).toBe("Careverse Digital Heart™");
    window.history.pushState({}, "", "/");
  });
});

describe("batida do coração no hero (como na HexaImaging, 2026-12-16)", () => {
  it("o coração fica dentro de .cv-hero-beat, que bate e brilha em loop e para com movimento reduzido", () => {
    const { container } = renderPage();
    const art = landingRoot(container).querySelector(".cv-hero-art")!;
    expect(art.parentElement).toHaveClass("cv-hero-beat");
    const css = fs.readFileSync(path.join(process.cwd(), "src/styles/careverse-landing.css"), "utf8");
    expect(css).toMatch(/@keyframes cv-heart-beat\s*\{0%\{transform:scale\(1\)\}8%\{transform:scale\(1\.022\)\}16%\{transform:scale\(1\.004\)\}24%\{transform:scale\(1\.014\)\}36%,100%\{transform:scale\(1\)\}\}/);
    expect(css).toMatch(/\.cv-hero-beat \{[^}]*animation:cv-heart-beat 1\.05s cubic-bezier\(\.3,0,\.3,1\) infinite/);
    expect(css).toMatch(/\.cv-hero-beat::after \{[^}]*animation:cv-heart-glow 1\.05s ease-out infinite/);
    const reduced = css.slice(css.indexOf("@media (prefers-reduced-motion:reduce)"));
    expect(reduced).toMatch(/\.cv-hero-beat[^{]*\{[^}]*animation:none/);
  });
});
