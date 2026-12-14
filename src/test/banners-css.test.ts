import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(__dirname, "../styles/banners.css"), "utf8");

const rule = (source: string, selector: string) => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(`(?:^|[}\\s])${escaped}\\s*\\{([^}]*)\\}`, "m"));
  return match ? match[1] : "";
};

describe("CSS do carrossel", () => {
  it("o título do banner vence `.home h2` em especificidade", () => {
    expect(rule(css, ".banners .banners__title")).toMatch(/font:/);
    expect(css).not.toMatch(/(?<!\.banners )\.banners__title\s*\{/);
  });

  it("os slides empilham na mesma célula de grid, para a altura não mudar a cada troca", () => {
    expect(rule(css, ".banners__slides")).toMatch(/display:\s*grid/);
    expect(rule(css, ".banners__slide")).toMatch(/grid-area:\s*1\s*\/\s*1/);
  });

  it("slide inativo some com visibility e opacidade, sem display:none", () => {
    const inactive = rule(css, ".banners__slide");
    expect(inactive).toMatch(/visibility:\s*hidden/);
    expect(inactive).toMatch(/opacity:\s*0/);
    expect(rule(css, ".banners__slide.is-active")).toMatch(/visibility:\s*visible/);
    expect(css).not.toMatch(/\[hidden\]/);
  });
});
