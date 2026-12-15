import { readFileSync } from "node:fs";
import { join } from "node:path";
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { heroCutouts } from "@/data/pages/solutions";

const css = (file: string) => readFileSync(join(process.cwd(), "src/styles", file), "utf8");
const rule = (source: string, selector: string) => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return source.match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? "";
};

describe("largura e tipografia", () => {
  it("o conteúdo usa a tela inteira com um respiro lateral, alinhado ao cabeçalho", () => {
    const tokens = css("tokens.css");
    expect(tokens).toMatch(/--content-max:\s*160rem;/);
    expect(tokens).toMatch(/--gutter:\s*clamp\(1rem,\s*3\.2vw,\s*4\.5rem\);/);
    expect(rule(css("chrome.css"), ".site-header")).toMatch(/--header-gutter:\s*var\(--gutter\);/);
  });

  it("o texto corrido cresce um pouco nas telas largas", () => {
    const tokens = css("tokens.css");
    expect(tokens).toMatch(/--step-0:\s*clamp\(1\.0625rem,[^;]+,\s*1\.25rem\);/);
    expect(tokens).toMatch(/--step--1:\s*clamp\(0\.875rem,[^;]+,\s*1rem\);/);
    expect(tokens).toMatch(/--step-1:\s*clamp\(1\.3125rem,[^;]+,\s*1\.5rem\);/);
  });

  it("o equipamento do topo das páginas aparece recortado, sem a caixa branca", () => {
    const page = css("page.css");
    const media = rule(page, ".page-hero .page-hero__media--cutout");
    expect(media).toMatch(/background:\s*transparent/);
    expect(media).toMatch(/border-radius:\s*0/);
    expect(media).toMatch(/overflow:\s*visible/);
  });

  it("todo equipamento recortado do topo existe em public/ e está marcado como recorte", () => {
    for (const [key, image] of Object.entries(heroCutouts)) {
      expect(image.cutout, key).toBe(true);
      expect(image.src, key).toMatch(/-recorte\.webp$/);
      expect(existsSync(join(process.cwd(), "public", image.src)), image.src).toBe(true);
    }
  });
});
