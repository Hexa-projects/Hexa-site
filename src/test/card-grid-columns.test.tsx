import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import CardGrid from "@/components/page/CardGrid";

const cards = (n: number) => Array.from({ length: n }, (_, i) => ({ title: `Card ${i + 1}`, body: "Texto." }));
const cols = (n: number) => {
  const { container } = render(
    <MemoryRouter>
      <CardGrid items={cards(n)} />
    </MemoryRouter>,
  );
  return (container.querySelector(".page-cards") as HTMLElement).style.getPropertyValue("--cards-cols");
};

describe("grade de cards sem card sobrando", () => {
  it.each([
    [3, "3"],
    [4, "4"],
    [5, "5"],
    [6, "3"],
    [8, "4"],
  ])("%i cards dividem a linha em %s colunas", (n, expected) => {
    expect(cols(n)).toBe(expected);
  });

  it("quantidades que não fecham a linha (1, 2, 7, 10, 11) seguem a grade automática", () => {
    for (const n of [1, 2, 7, 10, 11]) expect(cols(n), String(n)).toBe("");
    expect(cols(9)).toBe("3");
    expect(cols(12)).toBe("4");
  });

  it("o CSS usa o número de colunas só a partir de 1100 px", () => {
    const css = readFileSync(join(process.cwd(), "src/styles/page.css"), "utf8");
    expect(css).toMatch(/@media \(min-width: 1100px\)\s*\{\s*\.page-cards\[style\*="--cards-cols"\]\s*\{\s*grid-template-columns:\s*repeat\(var\(--cards-cols\), minmax\(0, 1fr\)\);/);
  });

  it("os números da estrutura não encostam na lista logo abaixo", () => {
    const css = readFileSync(join(process.cwd(), "src/styles/page.css"), "utf8");
    expect(css).toMatch(/\.page-facts \+ \.page-points\s*\{\s*margin-top:\s*var\(--space-7\);/);
  });
});
