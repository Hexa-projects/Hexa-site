import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Layout from "@/components/layout/Layout";
import { mainSite, sitePath, SiteProvider, useSite, type SiteConfig } from "@/components/layout/SiteContext";
import { canonicalUrl } from "@/data/routes";
import { isVetHost, MAIN_HOSTS, VET_HOST, VET_ORIGIN, vetEntryHref } from "@/lib/site";

const original = window.matchMedia;
afterEach(() => {
  window.matchMedia = original;
  cleanup();
  document.body.className = "";
  document.body.style.overflow = "";
});

const setQueries = (...truthy: string[]) => {
  window.matchMedia = ((query: string) => ({
    matches: truthy.some((fragment) => query.includes(fragment)),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
};

const renderWith = (site: SiteConfig, ui: React.ReactElement, path = "/servicos") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <SiteProvider value={site}>{ui}</SiteProvider>
    </MemoryRouter>,
  );

describe("hosts", () => {
  it("reconhece o host Vet e leva o botão ao domínio Vet só nos hosts do site principal", () => {
    expect(VET_HOST).toBe("vet.hexamedical.com.br");
    expect(VET_ORIGIN).toBe("https://vet.hexamedical.com.br");
    expect(MAIN_HOSTS).toEqual(["www.hexamedical.com.br", "hexamedical.com.br"]);
    expect(isVetHost("vet.hexamedical.com.br")).toBe(true);
    expect(isVetHost("www.hexamedical.com.br")).toBe(false);
    expect(vetEntryHref("www.hexamedical.com.br")).toBe("https://vet.hexamedical.com.br/");
    expect(vetEntryHref("hexamedical.com.br")).toBe("https://vet.hexamedical.com.br/");
    expect(vetEntryHref("localhost")).toBe("/vet");
    expect(vetEntryHref("meu-site-abc.vercel.app")).toBe("/vet");
  });
});

describe("mainSite e sitePath", () => {
  it("é puro e muda só o destino da Linha Veterinária conforme o host", () => {
    const prod = mainSite("www.hexamedical.com.br");
    const local = mainSite("localhost");
    expect(prod.navigation.at(-1)).toMatchObject({ label: "Linha Veterinária", href: "https://vet.hexamedical.com.br/", external: true, variant: "button" });
    expect(local.navigation.at(-1)).toMatchObject({ label: "Linha Veterinária", href: "/vet", external: true, variant: "button" });
    expect(prod).toMatchObject({ id: "main", basePath: "", canonicalOrigin: "https://www.hexamedical.com.br", contactHref: "/contato" });
    expect(prod.brand).toEqual({ label: "Hexamedical" });
    expect(mainSite("localhost")).toEqual(local);
  });

  it("sitePath junta o basePath e trata a raiz", () => {
    const main = mainSite("localhost");
    expect(sitePath(main, "/")).toBe("/");
    expect(sitePath(main, "/contato")).toBe("/contato");
    const vet: SiteConfig = { ...main, id: "vet", basePath: "/vet" };
    expect(sitePath(vet, "/")).toBe("/vet");
    expect(sitePath(vet, "/tomografia")).toBe("/vet/tomografia");
  });

  it("useSite sem provedor cai no site principal", () => {
    const Probe = () => <p>{useSite().id}</p>;
    render(<Probe />);
    expect(screen.getByText("main")).toBeInTheDocument();
  });

  it("canonicalUrl aceita a origem do site", () => {
    expect(canonicalUrl("/x", "https://vet.hexamedical.com.br")).toBe("https://vet.hexamedical.com.br/x");
    expect(canonicalUrl("/x/")).toBe("https://www.hexamedical.com.br/x");
    expect(canonicalUrl("/", "https://vet.hexamedical.com.br")).toBe("https://vet.hexamedical.com.br/");
  });
});

describe("header e rodapé do site principal", () => {
  it("o header tem os 5 itens, nessa ordem, e o botão aponta conforme o host", () => {
    setQueries();
    renderWith(mainSite("www.hexamedical.com.br"), <Header />);
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    const items = Array.from(nav.querySelectorAll(".site-nav-item")).map((el) => el.querySelector(".site-nav-link")!.textContent);
    expect(items).toEqual(["A Hexamedical", "Ressonância Magnética", "HexAI", "Ouvidoria", "Linha Veterinária"]);
    const vet = within(nav).getByRole("link", { name: "Linha Veterinária" });
    expect(vet).toHaveAttribute("href", "https://vet.hexamedical.com.br/");
    expect(vet).toHaveClass("site-nav-link--button");
    expect(vet.querySelector("svg")).toBeNull();
    expect(vet).not.toHaveAttribute("aria-expanded");
    cleanup();
    renderWith(mainSite("localhost"), <Header />);
    expect(screen.getByRole("link", { name: "Linha Veterinária" })).toHaveAttribute("href", "/vet");
  });

  it("o dropdown da RM lista os 4 modelos e a unidade móvel com miniatura e o da HexAI lista as 4 soluções", () => {
    setQueries();
    renderWith(mainSite("localhost"), <Header />);
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    fireEvent.mouseEnter(within(nav).getByRole("link", { name: "Ressonância Magnética" }).closest(".site-nav-item")!);
    const panel = nav.querySelector<HTMLElement>(".site-nav-panel")!;
    const links = within(panel).getAllByRole("link");
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      "/solucoes/o-scan-smart",
      "/solucoes/s-scan-open",
      "/solucoes/g-scan",
      "/solucoes/magnifico-open",
      "/solucoes/unidade-movel",
    ]);
    expect(links.map((a) => a.querySelector(".site-nav-panel__text > span")!.textContent)).toEqual([
      "O-scan SMART",
      "S-scan Open",
      "G-scan Open",
      "Magnifico Open",
      "Unidade móvel (Carreta da Saúde)",
    ]);
    for (const a of links) {
      const img = a.querySelector("img")!;
      expect(img.getAttribute("src")).toMatch(/^\/media\/(home\/showroom|carreta)\/.+\.webp$/);
      expect(img).toHaveAttribute("alt", "");
    }
    fireEvent.mouseLeave(within(nav).getByRole("link", { name: "Ressonância Magnética" }).closest(".site-nav-item")!);
    fireEvent.mouseEnter(within(nav).getByRole("link", { name: "HexAI" }).closest(".site-nav-item")!);
    const hexai = within(nav.querySelector<HTMLElement>(".site-nav-panel")!).getAllByRole("link");
    expect(hexai.map((a) => [a.querySelector(".site-nav-panel__text > span")!.textContent, a.getAttribute("href")])).toEqual([
      ["Careverse", "/solucoes/careverse"],
      ["SwiftMR", "/solucoes/swiftmr"],
      ["JLK", "/solucoes/jlk"],
      ["Radiobotics", "/solucoes/radiobotics"],
      ["VUNO", "/solucoes/vuno"],
    ]);
    expect(nav.querySelectorAll(".site-nav-panel img")).toHaveLength(0);
  });

  it("a Ouvidoria é entrada própria do header (fora da lista de A Hexamedical) e continua no rodapé", () => {
    setQueries();
    renderWith(mainSite("localhost"), <Layout><p>x</p></Layout>);
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    fireEvent.mouseEnter(within(nav).getByRole("link", { name: "A Hexamedical" }).closest(".site-nav-item")!);
    const panel = nav.querySelector<HTMLElement>(".site-nav-panel")!;
    expect(within(panel).getAllByRole("link").map((a) => a.textContent)).toEqual(["Sobre nós", "Blog", "Contato"]);
    expect(within(panel).queryByRole("link", { name: "Ouvidoria" })).toBeNull();
    expect(within(nav).getByRole("link", { name: "Ouvidoria" })).toHaveAttribute("href", "/ouvidoria");
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: "Ouvidoria" })).toHaveAttribute("href", "/ouvidoria");
  });

  it("o rodapé principal mantém Raio-X, Bombas, Densitometria e Serviços e leva a Linha veterinária ao host certo", () => {
    setQueries();
    renderWith(mainSite("www.hexamedical.com.br"), <Footer />);
    const footer = screen.getByRole("contentinfo");
    for (const name of ["Raio-X digital", "Bombas injetoras", "Densitometria", "Manutenção", "Linha veterinária", "Todas as soluções"]) {
      expect(within(footer).getByRole("link", { name })).toBeInTheDocument();
    }
    expect(within(footer).getByRole("link", { name: "Linha veterinária" })).toHaveAttribute("href", "https://vet.hexamedical.com.br/");
    expect(within(footer).getByRole("heading", { name: "Serviços" })).toBeInTheDocument();
  });

  it("o rodapé mostra o endereço com o CEP e as três redes sociais", () => {
    setQueries();
    renderWith(mainSite("www.hexamedical.com.br"), <Footer />);
    const footer = screen.getByRole("contentinfo");
    expect(footer.textContent).toContain("Av. Dr. José Fornari, 1236, Ferrazópolis, São Bernardo do Campo/SP, CEP 09790-400");
    const hrefs = {
      Instagram: "https://www.instagram.com/hexamedical",
      YouTube: "https://www.youtube.com/@hexamedical",
      Facebook: "https://www.facebook.com/hexamedical",
    };
    for (const [name, href] of Object.entries(hrefs)) {
      const link = within(footer).getByRole("link", { name });
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    expect(footer.textContent).not.toMatch(/futuremed/i);
  });

  it("a etiqueta da marca e o link do logo seguem o site", () => {
    setQueries();
    const vetLike: SiteConfig = { ...mainSite("localhost"), id: "vet", basePath: "/vet", brand: { label: "Hexamedical", tag: "Vet" } };
    renderWith(vetLike, <Header />);
    const header = screen.getByRole("banner");
    expect(header.querySelector(".site-header__tag")).toHaveTextContent("Vet");
    expect(within(header).getByRole("link", { name: "Hexamedical Vet, página inicial" })).toHaveAttribute("href", "/vet");
    cleanup();
    renderWith(mainSite("localhost"), <Header />);
    expect(screen.getByRole("banner").querySelector(".site-header__tag")).toBeNull();
    expect(screen.getByRole("link", { name: "Hexamedical, página inicial" })).toHaveAttribute("href", "/");
  });

  it("o WhatsApp usa a mensagem do site", () => {
    setQueries();
    const custom: SiteConfig = { ...mainSite("localhost"), whatsappMessage: "Olá! Teste de mensagem." };
    renderWith(custom, <Layout><p>x</p></Layout>);
    expect(screen.getByRole("link", { name: "Conversar pelo WhatsApp" }).getAttribute("href")).toContain(encodeURIComponent("Olá! Teste de mensagem."));
  });
});
