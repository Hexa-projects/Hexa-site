import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Index from "@/pages/Index";
import { lifecycle, showroom, showroomFilters } from "@/data/home";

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

const renderHome = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/"]}>
        <Index />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("home do celular", () => {
  it("tem h1 oculto, carrossel, botão de contato e campo de busca", () => {
    setMobile(true);
    const { container } = renderHome();
    expect(screen.getByRole("heading", { level: 1, name: "Ressonância magnética, instalação e manutenção" })).toBeInTheDocument();
    expect(container.querySelector("canvas")).toBeNull();
    expect(screen.getByRole("region", { name: "Destaques" })).toBeInTheDocument();
    expect(container.querySelector(".home-m__hero")).toBeNull();
    expect(screen.getByRole("link", { name: "Falar com especialista" })).toHaveAttribute("href", "#contato");
  });

  it("tem o bloco da Carreta da Saúde logo depois do carrossel, com o vídeo sem pré-carga", () => {
    setMobile(true);
    const { container } = renderHome();
    const region = screen.getByRole("region", { name: "Ressonância onde não há ressonância" });
    expect(screen.getByRole("region", { name: "Destaques" }).compareDocumentPosition(region) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(region.querySelector("video")).toHaveAttribute("preload", "none");
    expect(container.querySelector(".home-m")).toContainElement(region);
  });

  it("o campo de busca da abertura abre o menu com foco na busca", () => {
    setMobile(true);
    renderHome();
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Buscar equipamento ou serviço" }));
    });
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();
    expect(screen.getByRole("searchbox")).toHaveFocus();
  });

  it("mostra os números da empresa por inteiro", () => {
    setMobile(true);
    renderHome();
    expect(screen.getByText("São Paulo, Rio de Janeiro, Belo Horizonte, Goiânia e Florianópolis")).toBeInTheDocument();
    expect(screen.getByText("+16 anos")).toBeInTheDocument();
  });

  it("tem 3 atalhos para o WhatsApp em nova aba", () => {
    setMobile(true);
    renderHome();
    const region = screen.getByRole("region", { name: "Do que você precisa?" });
    expect(region).toHaveAttribute("id", "contato");
    const links = within(region).getAllByRole("link");
    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(link.getAttribute("href")).toContain("wa.me");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("o catálogo alterna para Serviços", () => {
    setMobile(true);
    renderHome();
    const catalog = screen.getByRole("region", { name: "Catálogo" });
    expect(within(catalog).getByRole("button", { name: "Equipamentos" })).toHaveAttribute("aria-pressed", "true");
    expect(within(catalog).getByRole("link", { name: "Ver todos os equipamentos" })).toHaveAttribute("href", "/solucoes");
    fireEvent.click(within(catalog).getByRole("button", { name: "Serviços" }));
    expect(within(catalog).getByRole("link", { name: /Reparo e laboratório/ })).toBeInTheDocument();
    expect(within(catalog).getByRole("link", { name: "Ver todos os serviços" })).toHaveAttribute("href", "/servicos");
  });

  it("o filtro Veterinária mostra Vet-MR Grande e esconde Magnifico Open; máximo de 5 itens", () => {
    setMobile(true);
    renderHome();
    const catalog = screen.getByRole("region", { name: "Catálogo" });
    expect(within(catalog).getByRole("link", { name: /Magnifico Open/ })).toBeInTheDocument();
    expect(within(catalog).getAllByRole("link", { name: /Ressonância|scan|Vet|Turbo|Space|Accutron|DigiEye|HexAI|Magnifico/i }).length).toBeGreaterThan(0);
    fireEvent.click(within(catalog).getByRole("button", { name: "Veterinária" }));
    expect(within(catalog).getByRole("link", { name: /Vet-MR Grande/ })).toBeInTheDocument();
    expect(within(catalog).queryByRole("link", { name: /Magnifico Open/ })).toBeNull();
    fireEvent.click(within(catalog).getByRole("button", { name: "Todos" }));
    const rows = catalog.querySelectorAll(".home-m__list a");
    expect(rows.length).toBe(5);
  });

  it("só mostra filtros que têm itens", () => {
    setMobile(true);
    renderHome();
    const catalog = screen.getByRole("region", { name: "Catálogo" });
    for (const filter of showroomFilters) {
      const has = filter.id === "todos" || showroom.some((item) => item.filters.includes(filter.id as never));
      expect(within(catalog).queryByRole("button", { name: filter.label }) !== null).toBe(has);
    }
  });

  it("as etapas seguem o padrão de abas", () => {
    setMobile(true);
    renderHome();
    const region = screen.getByRole("region", { name: "Da compra ao reparo" });
    const tablist = within(region).getByRole("tablist");
    const tabs = within(tablist).getAllByRole("tab");
    expect(tabs).toHaveLength(lifecycle.length);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(tabs[0]).toHaveAttribute("aria-controls");
    fireEvent.click(within(region).getByRole("tab", { name: "Laboratório" }));
    expect(within(region).getByRole("tab", { name: "Laboratório" })).toHaveAttribute("aria-selected", "true");
    const stage = lifecycle.find((item) => item.id === "laboratorio")!;
    const panel = within(region).getByRole("tabpanel");
    expect(within(panel).getByText(stage.body)).toBeInTheDocument();
    expect(within(panel).getByRole("link", { name: stage.linkLabel })).toHaveAttribute("href", stage.href);
  });

  it("as setas movem a aba e o foco", () => {
    setMobile(true);
    renderHome();
    const region = screen.getByRole("region", { name: "Da compra ao reparo" });
    const tabs = within(region).getAllByRole("tab");
    tabs[0].focus();
    fireEvent.keyDown(tabs[0], { key: "ArrowRight" });
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(tabs[1]).toHaveFocus();
    fireEvent.keyDown(tabs[1], { key: "ArrowLeft" });
    expect(tabs[0]).toHaveFocus();
    fireEvent.keyDown(tabs[0], { key: "ArrowLeft" });
    expect(tabs[tabs.length - 1]).toHaveFocus();
  });

  it("tem os dois vídeos no trilho", () => {
    setMobile(true);
    const { container } = renderHome();
    const region = screen.getByRole("region", { name: "Quem já trabalhou com a gente" });
    expect(region.querySelectorAll("video")).toHaveLength(2);
    expect(container.querySelector(".home-m__rail")).not.toBeNull();
  });
});

describe("home no computador", () => {
  it("mostra a home larga, sem a do celular e sem palco", () => {
    setMobile(false);
    const { container } = renderHome();
    expect(container.querySelector(".home-m")).toBeNull();
    expect(container.querySelector(".home")).not.toBeNull();
    expect(container.querySelector("canvas, .stage-canvas, .stage-fallback")).toBeNull();
  });
});
