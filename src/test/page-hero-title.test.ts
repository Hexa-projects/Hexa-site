import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Em 1024 px a coluna do título da página interna tem ~420 px, e o título em --step-4 (69 px)
 * partia "Manutenção," no meio. O título passa a respeitar a largura da própria coluna.
 */
const css = readFileSync(join(process.cwd(), "src", "styles", "page.css"), "utf8");
const rule = (selector: string) => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return css.match(new RegExp(`(?:^|[}\\s])${escaped}\\s*\\{([^}]*)\\}`, "m"))?.[1] ?? "";
};

describe("título do topo das páginas internas", () => {
  it("a coluna do texto é um contêiner de largura", () => {
    expect(rule(".page-hero__copy")).toMatch(/container-type:\s*inline-size/);
  });

  it("o tamanho do título não passa de uma fração da largura da coluna", () => {
    expect(rule(".page-hero__title")).toMatch(/font-size:\s*min\(var\(--step-4\),\s*[\d.]+cqi\)/);
  });
});
