import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import MagnificoPage from "@/pages/solucoes/MagnificoPage";
import ServicePage from "@/pages/servicos/ServicePage";
import { magnifico } from "@/data/pages/magnifico";
import { ScrollTrigger } from "@/lib/motion";

const original = window.matchMedia;
afterEach(() => {
  window.matchMedia = original;
  cleanup();
  document.body.className = "";
});

const setMobile = (matches: boolean) => {
  window.matchMedia = ((query: string) => ({
    matches: query.includes("max-width: 767px") ? matches : false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
};

const renderAt = (path: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/solucoes/magnifico-open" element={<MagnificoPage />} />
          <Route path="/servicos/:slug" element={<ServicePage />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("kit das internas no celular", () => {
  it("mostra o link de voltar para a penúltima migalha", () => {
    setMobile(true);
    renderAt("/solucoes/magnifico-open");
    const back = screen.getByRole("link", { name: "‹ Ressonância magnética" });
    expect(back).toHaveAttribute("href", "/solucoes/ressonancia-magnetica");
    expect(back).toHaveClass("page-back");
  });

  it("no serviço, o voltar leva à lista de serviços", () => {
    setMobile(true);
    renderAt("/servicos/reparo");
    expect(screen.getByRole("link", { name: "‹ Serviços" })).toHaveAttribute("href", "/servicos");
  });

  it("no computador não existe o link de voltar nem a barra de seções", () => {
    setMobile(false);
    renderAt("/solucoes/magnifico-open");
    expect(screen.queryByRole("link", { name: /^‹/ })).toBeNull();
    expect(screen.queryByRole("navigation", { name: "Nesta página" })).toBeNull();
  });

  it("monta a barra 'Nesta página' com chips para as seções, dando id a quem não tem", () => {
    setMobile(true);
    const { container } = renderAt("/servicos/reparo");
    const nav = screen.getByRole("navigation", { name: "Nesta página" });
    const links = within(nav).getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(3);
    for (const link of links) {
      const id = (link.getAttribute("href") ?? "").slice(1);
      expect(id).not.toBe("");
      expect(container.ownerDocument.getElementById(id), id).not.toBeNull();
    }
    expect(new Set(links.map((l) => l.getAttribute("href"))).size).toBe(links.length);
    expect(links[0]).toHaveAttribute("aria-current", "true");
  });

  it("a barra também existe na página do Magnifico (inclui a cena)", () => {
    setMobile(true);
    renderAt("/solucoes/magnifico-open");
    const nav = screen.getByRole("navigation", { name: "Nesta página" });
    expect(within(nav).getByRole("link", { name: magnifico.scene.title })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: "Dados técnicos" })).toHaveAttribute("href", "#ficha-tecnica");
  });

  it("a ficha mostra 6 linhas e o botão que expande e recolhe", () => {
    setMobile(true);
    renderAt("/solucoes/magnifico-open");
    const total = magnifico.specs.length;
    expect(total).toBe(14);
    const button = screen.getByRole("button", {
      name: `Ver as ${total} linhas da ficha`,
    });
    expect(button).toHaveAttribute("aria-expanded", "false");
    const table = screen.getByRole("table", { name: /Ficha técnica/ });
    expect(within(table).getAllByRole("row")).toHaveLength(6);
    expect(screen.queryByRole("rowheader", { name: "Recursos" })).toBeNull();
    expect(within(table.parentElement as HTMLElement).getByText(/^Fonte: Esaote/)).toBeInTheDocument();

    fireEvent.click(button);
    expect(within(table).getAllByRole("row")).toHaveLength(total);
    expect(screen.getByRole("rowheader", { name: "Recursos" })).toBeInTheDocument();
    const less = screen.getByRole("button", { name: "Mostrar menos" });
    expect(less).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(less);
    expect(within(table).getAllByRole("row")).toHaveLength(6);
  });

  it("no computador a ficha é a tabela inteira, sem botão", () => {
    setMobile(false);
    renderAt("/solucoes/magnifico-open");
    const table = screen.getByRole("table", { name: /Ficha técnica/ });
    expect(within(table).getAllByRole("row")).toHaveLength(magnifico.specs.length);
    expect(screen.queryByRole("button", { name: /linhas da ficha/ })).toBeNull();
  });

  it("a cobertura vira cartões, com barra só para porcentagem", () => {
    setMobile(true);
    renderAt("/solucoes/magnifico-open");
    expect(screen.getByRole("heading", { level: 3, name: "Musculoesquelético" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Cobertura: 100%" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Cobertura: 87,5%" })).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: /parte relevante/ })).toBeNull();
    expect(screen.queryByRole("img", { name: /parcial/ })).toBeNull();
    expect(screen.getByText("parte relevante")).toBeInTheDocument();
    expect(screen.queryByRole("table", { name: /Cobertura clínica/ })).toBeNull();
  });

  it("no computador a cobertura continua uma tabela", () => {
    setMobile(false);
    renderAt("/solucoes/magnifico-open");
    expect(screen.getByRole("table", { name: /Cobertura clínica/ })).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: "Cobertura: 100%" })).toBeNull();
  });

  it("no celular a cena do Magnifico não prende a rolagem", () => {
    setMobile(true);
    renderAt("/solucoes/magnifico-open");
    expect(ScrollTrigger.getAll().filter((trigger) => trigger.pin)).toHaveLength(0);
  });
});
