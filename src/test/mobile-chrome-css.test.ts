import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(__dirname, "../styles/mobile-chrome.css"), "utf8");

describe("CSS do menu de tela cheia", () => {
  it("o menu e a busca têm regras fora de qualquer @media, para valer em 1100 px ou mais", () => {
    const firstMedia = css.indexOf("@media");
    for (const selector of [".mobile-menu {", ".site-search__field {", ".mm-rows a {", ".mobile-menu__actions {"]) {
      const at = css.indexOf(selector);
      expect(at, selector).toBeGreaterThan(-1);
      expect(at, selector).toBeLessThan(firstMedia);
    }
  });

  it("o cabeçalho compacto continua dentro do media query", () => {
    const firstMedia = css.indexOf("@media");
    expect(css.indexOf(".site-header--mobile .site-header__inner")).toBeGreaterThan(firstMedia);
  });
});
