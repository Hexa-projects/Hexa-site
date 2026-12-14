import { render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Header from "@/components/layout/Header";
import Index from "@/pages/Index";
import { companyFacts } from "@/data/home";

const renderHome = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/"]}>
        <Index />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("home clara", () => {
  it("o carrossel abre a página; as seções seguintes ficam na superfície clara", () => {
    renderHome();
    const carousel = screen.getByRole("region", { name: "Destaques" });
    expect(carousel.closest(".home__light")).toBeNull();
    for (const name of [
      "Quem vende também instala e conserta",
      "Especialidades",
      "Serviços",
      "Marcas com que trabalhamos",
      "Quem já trabalhou com a gente",
      "Fale com a equipe certa",
    ]) {
      expect(screen.getByRole("region", { name }).closest(".home__light"), name).not.toBeNull();
    }
  });
});

describe("cabeçalho da home", () => {
  const renderHeader = () =>
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Header />
      </MemoryRouter>,
    );

  it("é sólido e claro sobre o carrossel, com o logo original", () => {
    renderHeader();
    expect(screen.getByRole("banner")).not.toHaveClass("site-header--overlay");
    expect(screen.getByRole("banner")).not.toHaveClass("is-scrolled");
    expect(screen.getByRole("img", { name: "Hexamedical" })).toHaveAttribute("src", "/assets/brand/hexamedical-logo.webp");
  });
});

describe("copy da home", () => {
  it("apresenta a empresa com os números do site antigo", () => {
    renderHome();
    const region = screen.getByRole("region", { name: "Quem vende também instala e conserta" });
    expect(companyFacts.map((fact) => fact.value)).toEqual(["+16 anos", "5 unidades", "3 salas"]);
    // Sem afirmar representação: a Hexamedical trabalha com a linha aberta da Esaote.
    expect(region).toHaveTextContent("A Hexamedical trabalha com a linha de ressonância aberta Esaote e vende também tomografia veterinária");
    expect(region.textContent).not.toMatch(/representa/i);
    for (const fact of companyFacts) {
      expect(within(region).getByText(fact.value)).toBeInTheDocument();
      expect(within(region).getByText(fact.label)).toBeInTheDocument();
    }
  });
});
