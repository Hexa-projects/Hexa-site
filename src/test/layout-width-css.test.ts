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
  it("a margem lateral fica no meio termo da Futuremed (~96 px em 1440) e o conteúdo centraliza nas telas largas", () => {
    const tokens = css("tokens.css");
    expect(tokens).toMatch(/--content-max:\s*110rem;/);
    expect(tokens).toMatch(/--gutter:\s*clamp\(1\.25rem,\s*6\.6vw,\s*6rem\);/);
    const chrome = css("chrome.css");
    expect(rule(chrome, ".site-header")).toMatch(/--header-gutter:\s*var\(--gutter\);/);
    // Logo e menu na mesma coluna do conteúdo: as faixas do topo também param em --content-max.
    for (const inner of [".site-header__top-inner", ".site-header__bar-inner"]) {
      expect(rule(chrome, inner), inner).toMatch(/max-width:\s*var\(--content-max\)/);
      expect(rule(chrome, inner), inner).toMatch(/margin-inline:\s*auto/);
    }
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

describe("Careverse dentro do site", () => {
  it("a coluna da landing usa a mesma margem lateral do site", () => {
    const landing = css("careverse-landing.css");
    const tail = landing.slice(landing.lastIndexOf("/* Alinhamento com o site"));
    expect(tail).toMatch(/\.cv-landing\.cv-landing \.cv-container\s*\{\s*width:\s*calc\(min\(100%, var\(--content-max\)\) - 2 \* var\(--gutter\)\)/);
  });

  it("o rótulo do pé da abertura não fica embaixo do botão do WhatsApp", () => {
    const landing = css("careverse-landing.css");
    const tail = landing.slice(landing.lastIndexOf("/* Alinhamento com o site"));
    expect(tail).toMatch(/@media \(min-width: 768px\)\s*\{\s*\.cv-landing\.cv-landing \.cv-hero-bottom\s*\{\s*padding-right:\s*max\(0px, calc\(100px - var\(--gutter\)\)\)/);
  });
});

describe("cabeçalho compacto", () => {
  it("abaixo de 1100 px o logo segue a mesma margem do conteúdo", () => {
    const inner = rule(css("mobile-chrome.css"), ".site-header--mobile .site-header__inner");
    expect(inner).toMatch(/padding:\s*0 max\(12px, calc\(var\(--gutter\) - 4px\)\) 0 var\(--gutter\);/);
  });
});

describe("política de privacidade", () => {
  it("cita a página oficial do Careverse, que tem o formulário, e não a landing antiga", async () => {
    const { legalPages } = await import("@/data/pages/company");
    const text = JSON.stringify(legalPages.privacidade);
    expect(text).toContain("/solucoes/careverse");
    expect(text).not.toContain("/lp/careverse");
  });
});
