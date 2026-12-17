import { existsSync } from "node:fs";
import { join } from "node:path";
import { homeBanners } from "@/data/banners";
import { cleanup, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Index from "@/pages/Index";
import { partnerBrands, specialties } from "@/data/homeSections";
import { publicRoutes } from "@/data/routes";

const original = window.matchMedia;
afterEach(() => {
  window.matchMedia = original;
  cleanup();
});

const setMobile = (matches: boolean) => {
  window.matchMedia = ((query: string) => ({
    matches: query.includes("max-width: 767px") ? matches : false,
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

describe("home larga: seções por especialidade", () => {
  it("abre com o carrossel, segue com os números e depois Especialidades, Serviços e Marcas", () => {
    setMobile(false);
    const { container } = renderHome();
    expect(screen.getByRole("region", { name: "Destaques" })).toBeInTheDocument();
    expect(container.querySelector("canvas")).toBeNull();
    expect(container.querySelector(".hero")).toBeNull();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const titles = within(screen.getByRole("main"))
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);
    expect(titles).toEqual([
      homeBanners[0].title,
      "Ressonância onde não há ressonância",
      "Comece pelo seu caso",
      "Quem vende também instala e conserta",
      "Especialidades",
      "Serviços",
      "Marcas com que trabalhamos",
      "Quem já trabalhou com a gente",
      "Fale com a equipe certa",
    ]);
  });

  it("Especialidades tem 6 links com os títulos do plano e Densitometria vai para a própria página", () => {
    setMobile(false);
    renderHome();
    const region = screen.getByRole("region", { name: "Especialidades" });
    expect(region).toHaveTextContent("Escolha a linha e veja os modelos, os dados do fabricante e o que a instalação pede.");
    const links = within(region).getAllByRole("link");
    expect(links).toHaveLength(6);
    expect(specialties.map((item) => item.title)).toEqual([
      "Ressonância magnética",
      "Raio-X digital",
      "Bombas injetoras",
      "Densitometria",
      "Inteligência artificial",
      "Veterinária",
    ]);
    for (const item of specialties) {
      const link = within(region).getByRole("link", { name: new RegExp(item.title) });
      expect(link).toHaveAttribute("href", item.href);
      expect(item.href === "/vet" || publicRoutes.includes(item.href), item.href).toBe(true);
    }
    expect(within(region).getByRole("link", { name: /Densitometria/ })).toHaveAttribute("href", "/solucoes/densitometria");
  });

  it("Serviços mostra os quatro serviços", () => {
    setMobile(false);
    renderHome();
    const region = screen.getByRole("region", { name: "Serviços" });
    expect(within(region).getAllByRole("link")).toHaveLength(4);
  });

  it("Marcas com que trabalhamos mostra os 13 logos oficiais, cada um com o nome no alt", () => {
    setMobile(false);
    renderHome();
    const region = screen.getByRole("region", { name: "Marcas com que trabalhamos" });
    const names = [
      "Esaote", "DRGEM", "Rayence", "Mindray", "Medtron", "OsteoSys", "VUNO",
      "JLK", "Radiobotics", "AIRS Medical (SwiftMR)", "LG", "WDM", "Careverse",
    ];
    expect(partnerBrands.map((b) => b.name)).toEqual(names);
    const items = within(region).getAllByRole("listitem");
    expect(items).toHaveLength(13);
    items.forEach((item, i) => {
      const img = within(item).getByRole("img", { name: names[i] });
      expect(img.getAttribute("src")).toMatch(/^\/media\/home\/marcas\/[a-z]+\.(svg|png|webp)$/);
      expect(Number(img.getAttribute("width"))).toBeGreaterThan(0);
      expect(Number(img.getAttribute("height"))).toBeGreaterThan(0);
      expect(img).toHaveAttribute("loading", "lazy");
    });
  });

  it("todo logo de marca existe em public/", () => {
    partnerBrands.forEach((b) => {
      expect(existsSync(join(process.cwd(), "public", b.logo)), b.logo).toBe(true);
    });
  });
});

describe("home do celular com banners", () => {
  it("o carrossel vem antes de 'Do que você precisa?', com a busca logo abaixo e um só h1", () => {
    setMobile(true);
    renderHome();
    const carousel = screen.getByRole("region", { name: "Destaques" });
    const need = screen.getByRole("region", { name: "Do que você precisa?" });
    expect(carousel.compareDocumentPosition(need) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const search = screen.getByRole("button", { name: "Buscar equipamento ou serviço" });
    expect(carousel.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(search.compareDocumentPosition(need) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("fecha com a faixa de marcas: os mesmos 13 logos, depois dos vídeos", () => {
    setMobile(true);
    renderHome();
    const brands = screen.getByRole("region", { name: "Marcas com que trabalhamos" });
    const proof = screen.getByRole("region", { name: /quem já trabalhou/i });
    expect(proof.compareDocumentPosition(brands) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const imgs = within(brands).getAllByRole("img");
    expect(imgs.map((img) => img.getAttribute("alt"))).toEqual(partnerBrands.map((b) => b.name));
  });
});
