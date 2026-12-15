import { cleanup, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Link, MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Layout from "@/components/layout/Layout";

const original = window.matchMedia;
afterEach(() => {
  window.matchMedia = original;
  cleanup();
});

const setMobile = (matches: boolean) => {
  window.matchMedia = ((query: string) => ({
    matches,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
};

const renderLayout = () =>
  render(
    <MemoryRouter>
      <Layout>
        <Link to="/contato">ir</Link>
      </Layout>
    </MemoryRouter>,
  );

describe("botão flutuante do WhatsApp", () => {
  it("aparece no computador, no canto, e abre a conversa numa nova aba", () => {
    setMobile(false);
    renderLayout();
    const fab = screen.getByRole("link", { name: "Conversar pelo WhatsApp" });
    expect(fab).toHaveClass("wa-fab");
    expect(fab.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(fab).toHaveAttribute("target", "_blank");
    expect(fab).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("no celular não aparece: a barra de baixo já tem o WhatsApp", () => {
    setMobile(true);
    renderLayout();
    expect(screen.queryByRole("link", { name: "Conversar pelo WhatsApp" })).toBeNull();
  });

  it("fica fixo no canto inferior direito, com alvo de 56 px", () => {
    const css = readFileSync(join(process.cwd(), "src/styles/chrome.css"), "utf8");
    const rule = css.match(/\.wa-fab\s*\{([^}]*)\}/)?.[1] ?? "";
    expect(rule).toMatch(/position:\s*fixed/);
    expect(rule).toMatch(/right:/);
    expect(rule).toMatch(/bottom:/);
    expect(rule).toMatch(/width:\s*56px/);
    expect(rule).toMatch(/height:\s*56px/);
  });
});
