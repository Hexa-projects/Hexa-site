import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Header from "@/components/layout/Header";
import Layout from "@/components/layout/Layout";
import { mainSite, SiteProvider } from "@/components/layout/SiteContext";
import { openMobileMenu } from "@/lib/mobileMenu";

const original = window.matchMedia;
afterEach(() => {
  window.matchMedia = original;
  cleanup();
  document.body.className = "";
  document.body.style.overflow = "";
});

/** Responde `true` só às consultas cujo texto está na lista. */
const setQueries = (...truthy: string[]) => {
  window.matchMedia = ((query: string) => ({
    matches: truthy.some((fragment) => query.includes(fragment)),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
};

const renderHeader = (path = "/servicos") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <SiteProvider value={mainSite("www.hexamedical.com.br")}>
        <Header />
      </SiteProvider>
    </MemoryRouter>,
  );

describe("header largo (a partir de 1100 px)", () => {
  it("tem a barra principal com os 6 itens (desenho, Unidade Móvel e Ouvidoria)", () => {
    setQueries();
    renderHeader();
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    const labels = mainSite("www.hexamedical.com.br").navigation.map((item) => item.label);
    expect(labels).toEqual(["A Hexamedical", "Ressonância Magnética", "Unidade Móvel", "HexAI", "Ouvidoria", "Linha Veterinária"]);
    for (const label of labels) {
      expect(within(nav).getByRole("link", { name: new RegExp(`^${label}`) })).toBeInTheDocument();
    }
    expect(nav.querySelectorAll(".site-nav-item")).toHaveLength(6);
  });

  it("só entradas com lista ganham aria-expanded; abre no foco e Esc devolve o foco ao link", () => {
    setQueries();
    renderHeader();
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    expect(within(nav).getByRole("link", { name: "Linha Veterinária" })).not.toHaveAttribute("aria-expanded");
    const ouvidoria = within(nav).getByRole("link", { name: "Ouvidoria" });
    expect(ouvidoria).toHaveAttribute("href", "/ouvidoria");
    expect(ouvidoria).not.toHaveAttribute("aria-expanded");
    expect(ouvidoria).not.toHaveClass("site-nav-link--button");
    const trigger = within(nav).getByRole("link", { name: "Ressonância Magnética" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Musculoesquelética e coluna")).toBeNull();
    act(() => trigger.focus());
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const panel = nav.querySelector<HTMLElement>(".site-nav-panel")!;
    expect(within(panel).getByRole("link", { name: /S-scan Open/ })).toBeInTheDocument();
    expect(within(panel).getByText("Musculoesquelética e coluna")).toBeInTheDocument();
    // Tab entra na lista aberta.
    const first = within(panel).getAllByRole("link")[0];
    act(() => first.focus());
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(first, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("marca como ativa a entrada da rota atual", () => {
    setQueries();
    renderHeader("/solucoes/s-scan-open");
    expect(screen.getByRole("link", { name: "Ressonância Magnética" })).not.toHaveClass("site-nav-link--active");
    cleanup();
    renderHeader("/solucoes/ressonancia-magnetica/algo");
    expect(screen.getByRole("link", { name: "Ressonância Magnética" })).toHaveClass("site-nav-link--active");
    cleanup();
    renderHeader("/solucoes/hexai");
    expect(screen.getByRole("link", { name: "HexAI" })).toHaveClass("site-nav-link--active");
  });

  it("tem WhatsApp e e-mail na faixa de cima, sem telefone para ligar (2026-12-16: atendimento só por mensagem)", () => {
    setQueries();
    renderHeader();
    const header = screen.getByRole("banner");
    expect(header.querySelector('a[href^="tel:"]')).toBeNull();
    expect(header.textContent).not.toContain("97314");
    expect(header.querySelector('a[href="mailto:contato@hexamedical.com.br"]')).not.toBeNull();
    const wa = header.querySelector<HTMLAnchorElement>('a[href*="wa.me"]')!;
    expect(wa).toHaveAttribute("target", "_blank");
    expect(within(header).getByRole("button", { name: "Buscar" })).toBeInTheDocument();
    expect(within(header).getByRole("link", { name: /Falar com especialista/ })).toHaveAttribute("href", "/contato");
    expect(screen.queryByRole("button", { name: "Abrir menu" })).toBeNull();
    expect(header.querySelector("#mobile-navigation")).toBeNull();
  });

  it("na home o header é sólido e o CTA desliza até o contato", () => {
    setQueries();
    renderHeader("/");
    expect(screen.getByRole("banner")).not.toHaveClass("site-header--overlay");
    expect(screen.getByRole("link", { name: /Falar com especialista/ })).toHaveAttribute("href", "/#contato");
  });

  it("o botão Buscar abre o menu de tela cheia com foco na busca", () => {
    setQueries();
    renderHeader();
    fireEvent.click(screen.getByRole("button", { name: "Buscar" }));
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();
    expect(screen.getByRole("searchbox")).toHaveFocus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("o evento de abrir o menu também funciona no modo largo", () => {
    setQueries();
    renderHeader();
    act(() => openMobileMenu());
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();
  });
});

describe("header compacto (até 1099 px)", () => {
  it("em 1024 px mostra Abrir menu, não a barra, e o menu tem um grupo por entrada", () => {
    setQueries("max-width: 1099px");
    render(
      <MemoryRouter initialEntries={["/servicos"]}>
        <SiteProvider value={mainSite("www.hexamedical.com.br")}>
          <Layout>
            <p>x</p>
          </Layout>
        </SiteProvider>
      </MemoryRouter>,
    );
    expect(screen.queryByRole("navigation", { name: "Navegação principal" })).toBeNull();
    expect(screen.queryByRole("navigation", { name: "Atalhos de contato" })).toBeNull();
    expect(document.body).not.toHaveClass("has-dock");
    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    const dialog = screen.getByRole("dialog", { name: "Menu" });
    expect(dialog.querySelectorAll("section.mm-group")).toHaveLength(6);
    expect(dialog.querySelector('a[href^="tel:"]')).toBeNull();
    expect(within(dialog).queryByRole("link", { name: "Ligar" })).toBeNull();
    expect(within(dialog).getByRole("link", { name: "E-mail" })).toHaveAttribute("href", "mailto:contato@hexamedical.com.br");
    expect(within(dialog).getByRole("link", { name: "Ouvidoria" })).toHaveAttribute("href", "/ouvidoria");
    // Entrada sem filhos: uma linha só, com o link dela (a Linha Veterinária é externa ao app, então vira <a>).
    expect(within(dialog).getByRole("link", { name: "Linha Veterinária" })).toHaveAttribute("href", "https://vet.hexamedical.com.br/");
    // Entrada com filhos: título como link e filhos em linhas.
    expect(within(dialog).getByRole("link", { name: "Ressonância Magnética" })).toHaveAttribute("href", "/solucoes/ressonancia-magnetica");
    expect(within(dialog).getByRole("link", { name: /S-scan Open/ })).toBeInTheDocument();
  });

  it("abaixo de 768 px a barra fixa continua aparecendo", () => {
    setQueries("max-width: 1099px", "max-width: 767px");
    render(
      <MemoryRouter initialEntries={["/servicos"]}>
        <Layout>
          <p>x</p>
        </Layout>
      </MemoryRouter>,
    );
    expect(screen.getByRole("navigation", { name: "Atalhos de contato" })).toBeInTheDocument();
  });
});
