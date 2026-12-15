import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import MobileHome from "@/components/home/mobile/MobileHome";

/**
 * Ritmo vertical do celular (queixa do Lucas em 2026-12-11: "as dobras estão muito juntas").
 * Regra: 48 px (--space-7) de cada lado da seção, título 24 px (--space-5) acima do conteúdo,
 * e faixas alternadas de fundo para marcar onde uma dobra termina e a outra começa.
 */

const css = (file: string) => readFileSync(join(process.cwd(), "src", "styles", file), "utf8");

/** Corpo da primeira regra cujo seletor é exatamente `selector`. */
const rule = (source: string, selector: string) => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(`(?:^|[}\\s])${escaped}\\s*\\{([^}]*)\\}`, "m"));
  return match ? match[1] : "";
};

afterEach(cleanup);

describe("ritmo vertical do celular", () => {
  it("home: seção com 48 px em cima e embaixo e título a 24 px do conteúdo", () => {
    const home = css("home-mobile.css");
    expect(rule(home, ".home-m__sec")).toMatch(/padding:\s*var\(--space-7\)\s+0\s*;/);
    expect(rule(home, ".home-m__sec > h2")).toMatch(/margin:\s*0\s+0\s+var\(--space-5\)\s*;/);
  });

  it("home: as faixas alternam de fundo para separar as dobras", () => {
    const home = css("home-mobile.css");
    expect(rule(home, ".home-m__sec--band")).toMatch(/background:\s*var\(--sand-100\)/);

    render(
      <MemoryRouter>
        <MobileHome />
      </MemoryRouter>,
    );
    const band = (name: RegExp) =>
      screen.getByRole("heading", { level: 2, name }).closest("section")?.classList.contains("home-m__sec--band");
    expect(band(/do que você precisa/i)).toBe(false);
    expect(band(/catálogo/i)).toBe(true);
    expect(band(/da compra ao reparo/i)).toBe(false);
    expect(band(/quem já trabalhou/i)).toBe(true);
    expect(band(/marcas com que trabalhamos/i)).toBe(false);
  });

  it("internas: 48 px de cada lado da seção e fio entre seções claras seguidas", () => {
    const page = css("page-mobile.css");
    expect(rule(page, ".page .page-section__inner")).toMatch(/padding:\s*var\(--space-7\)\s+20px\s*;/);
    expect(rule(page, ".page .page-section--light + .page-section--light .page-section__inner::before")).toMatch(
      /margin-bottom:\s*var\(--space-7\)/,
    );
    expect(rule(page, ".page .page-section__body")).toMatch(/margin-top:\s*var\(--space-5\)/);
  });
});
