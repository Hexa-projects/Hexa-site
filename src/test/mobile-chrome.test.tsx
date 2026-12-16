import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Link } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Layout from "@/components/layout/Layout";
import { openMobileMenu, OPEN_MENU_EVENT } from "@/lib/mobileMenu";

const original = window.matchMedia;
afterEach(() => {
  window.matchMedia = original;
  cleanup();
  document.body.className = "";
  document.body.style.overflow = "";
});

const setMobile = (matches: boolean) => {
  window.matchMedia = ((query: string) => ({
    matches,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
};

const renderLayout = (path = "/servicos") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Layout>
        <Link to="/contato">ir</Link>
      </Layout>
    </MemoryRouter>,
  );

describe("cabeçalho, menu, barra fixa e rodapé no celular", () => {
  it("mostra Buscar, WhatsApp e Abrir menu no cabeçalho", () => {
    setMobile(true);
    renderLayout();
    const header = screen.getByRole("banner");
    expect(within(header).getByRole("button", { name: "Buscar" })).toBeInTheDocument();
    const wa = within(header).getByRole("link", { name: "WhatsApp" });
    expect(wa.getAttribute("href")).toContain("wa.me");
    expect(decodeURIComponent(wa.getAttribute("href")!)).toContain("Olá! Vim pelo site da Hexamedical.");
    expect(within(header).getByRole("button", { name: "Abrir menu" })).toBeInTheDocument();
  });

  it("abre o menu, busca e fecha com Esc", () => {
    setMobile(true);
    renderLayout();
    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    const dialog = screen.getByRole("dialog", { name: "Menu" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(document.body.style.overflow).toBe("hidden");
    expect(within(dialog).getByRole("heading", { name: "A Hexamedical" })).toBeInTheDocument();
    const input = within(dialog).getByRole("searchbox", { name: "Buscar equipamento ou serviço" });
    fireEvent.change(input, { target: { value: "coluna" } });
    expect(within(dialog).getByRole("link", { name: /S-scan Open/ })).toBeInTheDocument();
    fireEvent.change(input, { target: { value: "xyzqw" } });
    expect(within(dialog).getByText(/Nada encontrado/)).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.body.style.overflow).not.toBe("hidden");
  });

  it("prende o Tab dentro do menu e devolve o foco a quem abriu", () => {
    setMobile(true);
    renderLayout();
    const opener = screen.getByRole("button", { name: "Abrir menu" });
    opener.focus();
    fireEvent.click(opener);
    const dialog = screen.getByRole("dialog", { name: "Menu" });
    const focusables = dialog.querySelectorAll<HTMLElement>("a[href], button, input");
    const last = focusables[focusables.length - 1];
    last.focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(dialog.contains(document.activeElement)).toBe(true);
    expect(focusables[0]).toHaveFocus();
    focusables[0].focus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(last).toHaveFocus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(opener).toHaveFocus();
  });

  it("o botão Buscar abre o menu com foco na busca", () => {
    setMobile(true);
    renderLayout();
    fireEvent.click(screen.getByRole("button", { name: "Buscar" }));
    expect(screen.getByRole("searchbox")).toHaveFocus();
  });

  it("openMobileMenu abre o menu pelo evento", () => {
    setMobile(true);
    renderLayout();
    expect(OPEN_MENU_EVENT).toBe("hexa:open-menu");
    act(() => openMobileMenu({ search: true }));
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();
    expect(screen.getByRole("searchbox")).toHaveFocus();
  });

  it("fecha o menu ao mudar de rota", () => {
    setMobile(true);
    renderLayout();
    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    fireEvent.click(screen.getByRole("link", { name: "ir" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("tem a barra fixa com WhatsApp e E-mail, sem Ligar", () => {
    setMobile(true);
    renderLayout();
    const dock = screen.getByRole("navigation", { name: "Atalhos de contato" });
    expect(within(dock).queryByRole("link", { name: "Ligar" })).toBeNull();
    expect(within(dock).getByRole("link", { name: "E-mail" })).toHaveAttribute("href", "mailto:comercial@hexamedical.com.br");
    expect(within(dock).getByRole("link", { name: "WhatsApp" }).getAttribute("href")).toContain("wa.me");
    expect(document.body).toHaveClass("has-dock");
  });

  it("o rodapé vira sanfona", () => {
    setMobile(true);
    renderLayout();
    const footer = screen.getByRole("contentinfo");
    const summary = within(footer).getByText("Serviços", { selector: "summary" });
    expect(summary.closest("details")).not.toBeNull();
  });
});

describe("no computador", () => {
  it("não tem barra fixa, botão Abrir menu nem sanfona", () => {
    setMobile(false);
    renderLayout();
    expect(screen.queryByRole("navigation", { name: "Atalhos de contato" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Abrir menu" })).toBeNull();
    expect(document.body).not.toHaveClass("has-dock");
    expect(screen.getByRole("contentinfo").querySelector("details")).toBeNull();
  });
});
