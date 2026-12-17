import { cleanup, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Index from "@/pages/Index";
import CaseRouter from "@/components/home/CaseRouter";
import { caseRoutes, caseRouterCopy } from "@/data/homeSections";
import { lines, contactPaths, rmLine } from "@/data/pages/solutions";
import { currentHostname, vetEntryHref } from "@/lib/site";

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

const expected: [string, string][] = [
  ["Clínicas de imagem", "/solucoes/clinicas-de-imagem"],
  ["Ortopedia", "/solucoes/ortopedia"],
  ["Prefeituras e interior", "/solucoes/unidade-movel"],
  ["Cardiologia com IA", "/solucoes/careverse"],
  ["Veterinária", vetEntryHref(currentHostname())],
  ["Preciso de manutenção", "/servicos/manutencao"],
];

describe("roteador Comece pelo seu caso", () => {
  it("tem seis cartões com título, uma linha de benefício sem número e o destino certo", () => {
    expect(caseRoutes.map((c) => [c.title, c.href])).toEqual(expected);
    for (const c of caseRoutes) {
      expect(c.body.length).toBeGreaterThan(10);
      expect(c.body).not.toMatch(/\d/);
      expect(c.body).not.toMatch(/garantid|previne|Futuremed/i);
    }
  });

  it("o componente mostra o título, a frase da spec e os seis links", () => {
    render(
      <MemoryRouter>
        <CaseRouter />
      </MemoryRouter>,
    );
    const region = screen.getByRole("region", { name: "Comece pelo seu caso" });
    expect(region).toHaveTextContent("Ressonância, imagem e serviço técnico com a mesma equipe, do projeto à manutenção.");
    expect(caseRouterCopy.intro).toBe("Ressonância, imagem e serviço técnico com a mesma equipe, do projeto à manutenção.");
    const links = within(region).getAllByRole("link");
    expect(links.map((a) => a.getAttribute("href"))).toEqual(expected.map(([, href]) => href));
    for (const [title] of expected) expect(within(region).getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
  });

  it.each([
    ["computador", false],
    ["celular", true],
  ])("na home do %s fica logo depois do bloco da carreta", (_name, mobile) => {
    setMobile(mobile);
    renderHome();
    const spot = screen.getByRole("region", { name: "Ressonância onde não há ressonância" });
    const router = screen.getByRole("region", { name: "Comece pelo seu caso" });
    expect(spot.compareDocumentPosition(router) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const between = screen.getAllByRole("region").filter((r) => spot.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING && r.compareDocumentPosition(router) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(between).toHaveLength(0);
    expect(within(router).getAllByRole("link")).toHaveLength(6);
  });
});

describe("CTAs por página", () => {
  const fivePages = ["bombas-injetoras", "radiografia-digital", "densitometria", "hexai", "swiftmr", "jlk", "radiobotics", "vuno"];

  it.each(fivePages)("a página %s não herda 'projeto da sala' no fechamento", (slug) => {
    const line = lines[slug];
    const [first] = contactPaths({ title: line.contactTitle, whatsappText: line.whatsappText, body: line.contactBody });
    expect(first.body).not.toMatch(/projeto da sala/i);
    expect(first.title).not.toMatch(/projeto da sala/i);
  });

  it("as páginas de RM seguem com 'projeto da sala'", () => {
    const [first] = contactPaths({ title: "x", whatsappText: "y" });
    expect(first.body).toMatch(/projeto da sala/);
  });

  it("injetoras e raio-X trazem a entrega concreta", () => {
    expect(lines["bombas-injetoras"].contactTitle).toBe("Receber a proposta da injetora para o seu equipamento");
    expect(lines["radiografia-digital"].contactTitle).toBe("Falar com a equipe sobre a sua sala de raio-X");
  });
});

describe("tabela comparativa de RM", () => {
  it("sem a linha Alimentação e sem 'sob consulta'", () => {
    expect(rmLine.compare.rows.map((r) => r.label)).not.toContain("Alimentação");
    expect(JSON.stringify(rmLine.compare)).not.toMatch(/sob consulta/);
    const field = rmLine.compare.rows.find((r) => r.label === "Campo magnético")!;
    expect(field.values[3]).toBe("informado na proposta técnica");
  });
});
