import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import MagnificoPage from "@/pages/solucoes/MagnificoPage";
import ProductPage from "@/pages/solucoes/ProductPage";
import { brochures, productPages } from "@/data/pages/solutions";
import { magnifico } from "@/data/pages/magnifico";

const MAX_BYTES = 6 * 1024 * 1024;
const publicFile = (href: string) => path.join(process.cwd(), "public", href);

const renderAt = (url: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[url]}>
        <Routes>
          <Route path="/solucoes/magnifico-open" element={<MagnificoPage />} />
          <Route path="/solucoes/:slug" element={<ProductPage />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );

const casos = [
  { url: "/solucoes/o-scan-smart", arquivo: "o-scan-smart", chave: "o-scan-smart" },
  { url: "/solucoes/s-scan-open", arquivo: "s-scan-open", chave: "s-scan-open" },
  { url: "/solucoes/g-scan", arquivo: "g-scan-open", chave: "g-scan" },
  { url: "/solucoes/magnifico-open", arquivo: "magnifico-open", chave: "magnifico-open" },
] as const;

describe("folhetos PDF nas páginas de ressonância", () => {
  for (const { url, arquivo, chave } of casos) {
    it(`${url}: o hero tem o link "Baixar folheto" com download e tamanho`, () => {
      renderAt(url);
      const link = screen.getByRole("link", { name: /Baixar folheto/ });
      expect(link).toHaveAttribute("href", `/media/folhetos/${arquivo}.pdf`);
      expect(link).toHaveAttribute("download");
      expect(link).toHaveAttribute("class", expect.stringContaining("button--quiet"));
      expect(link.textContent).toContain(`PDF, ${brochures[chave].sizeLabel}`);
      expect(link.textContent).toMatch(/PDF, \d+,\d MB/);
    });
  }

  it("os produtos e o Magnifico usam as constantes de brochures", () => {
    expect(productPages["o-scan-smart"].brochure).toBe(brochures["o-scan-smart"]);
    expect(productPages["s-scan-open"].brochure).toBe(brochures["s-scan-open"]);
    expect(productPages["g-scan"].brochure).toBe(brochures["g-scan"]);
    expect(magnifico.brochure).toBe(brochures["magnifico-open"]);
  });

  it("todo folheto listado existe em public/ e tem no máximo 6 MB", () => {
    const todos = Object.entries(brochures);
    expect(todos).toHaveLength(8);
    for (const [chave, { href, sizeLabel }] of todos) {
      expect(href, chave).toMatch(/^\/media\/folhetos\/[a-z0-9-]+\.pdf$/);
      const file = publicFile(href);
      expect(fs.existsSync(file), href).toBe(true);
      const bytes = fs.statSync(file).size;
      expect(bytes, href).toBeLessThanOrEqual(MAX_BYTES);
      expect(sizeLabel, href).toBe(`${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`);
    }
  });

  it("nenhum PDF em public/media/folhetos passa de 6 MB", () => {
    const dir = publicFile("/media/folhetos");
    for (const name of fs.readdirSync(dir)) expect(fs.statSync(path.join(dir, name)).size, name).toBeLessThanOrEqual(MAX_BYTES);
  });
});
