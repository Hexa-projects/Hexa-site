import { fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { shouldDowngrade } from "@/motion/capability";
import { bannerClip, heroClip } from "@/components/home/heroClip";
import RouteErrorBoundary from "@/components/RouteErrorBoundary";
import Index from "@/pages/Index";

const renderHome = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/"]}>
        <Index />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("palco: rebaixamento", () => {
  it("só rebaixa com duas janelas lentas seguidas", () => {
    expect(shouldDowngrade([30])).toBe(false);
    expect(shouldDowngrade([30, 60])).toBe(false);
    expect(shouldDowngrade([60, 30, 30])).toBe(true);
    expect(shouldDowngrade([59, 61])).toBe(false);
  });
});

describe("abertura: círculo do vídeo no mesmo referencial do anel", () => {
  it("usa a viewport (não a caixa do hero) para raio e centro", () => {
    const clip = heroClip({ aperture: 0.42, cx: 0.2, viewportWidth: 1280, viewportHeight: 585 });
    expect(clip.radius).toBeCloseTo(0.42 * 0.5 * 585 - 3, 5);
    expect(clip.x).toBeCloseTo(1280 * 0.7, 5);
    expect(clip.y).toBeCloseTo(585 / 2, 5);
  });
});

describe("abertura no celular: o círculo vira banner", () => {
  it("começa como um círculo centrado no banner, com 90% da altura", () => {
    const clip = bannerClip({ width: 343, height: 193, open: 0 });
    expect(clip.top).toBeCloseTo((193 - 0.9 * 193) / 2, 5);
    expect(clip.side).toBeCloseTo((343 - 0.9 * 193) / 2, 5);
    expect(clip.radius).toBeCloseTo((0.9 * 193) / 2, 5);
    expect(clip.ring).toBeCloseTo((0.9 * 193) / 2, 5);
  });

  it("termina como o banner inteiro, com cantos de 14 px, e o anel passa da diagonal", () => {
    const clip = bannerClip({ width: 343, height: 193, open: 1 });
    expect([clip.top, clip.side, clip.radius]).toEqual([0, 0, 14]);
    expect(clip.ring).toBeGreaterThan(Math.hypot(343, 193) / 2);
    expect(clip.css).toBe("inset(0px 0px round 14px)");
  });

  it("no meio do caminho, interpola recorte, cantos e anel", () => {
    const start = bannerClip({ width: 343, height: 193, open: 0 });
    const end = bannerClip({ width: 343, height: 193, open: 1 });
    const middle = bannerClip({ width: 343, height: 193, open: 0.5 });
    expect(middle.side).toBeCloseTo(start.side / 2, 5);
    expect(middle.radius).toBeCloseTo((start.radius + end.radius) / 2, 5);
    expect(middle.ring).toBeCloseTo((start.ring + end.ring) / 2, 5);
  });
});

describe("rotas: falha de carregamento", () => {
  it("mostra uma saída quando o pacote da página não carrega", () => {
    const Broken = () => {
      throw new Error("Failed to fetch dynamically imported module");
    };
    const original = console.error;
    console.error = () => {};
    render(
      <RouteErrorBoundary>
        <Broken />
      </RouteErrorBoundary>,
    );
    console.error = original;
    expect(screen.getByRole("heading", { name: /não carregou/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /recarregar/i })).toBeInTheDocument();
  });
});

describe("home: ajustes da revisão", () => {
  it("os vídeos de prova mostram um botão próprio e só ganham controles ao tocar", () => {
    renderHome();
    const region = screen.getByRole("region", { name: "Quem já trabalhou com a gente" });
    const buttons = within(region).getAllByRole("button", { name: /^Assistir/ });
    expect(buttons).toHaveLength(2);
    const videos = region.querySelectorAll("video");
    for (const video of videos) expect(video).not.toHaveAttribute("controls");
    fireEvent.click(buttons[0]);
    expect(videos[0]).toHaveAttribute("controls");
  });

  it("a triagem mostra os ícones sem depender de hover", () => {
    renderHome();
    const region = screen.getByRole("region", { name: "Fale com a equipe certa" });
    for (const row of region.querySelectorAll(".triage__row")) expect(row).toHaveClass("is-in");
  });

  it("cada assunto da triagem tem o seu ícone (equipamento, manutenção, placa de circuito, escolhida pelo Lucas em 2026-12-17) no lugar do anel, e a etapa segue escrita", () => {
    renderHome();
    const region = screen.getByRole("region", { name: "Fale com a equipe certa" });
    const icons = Array.from(region.querySelectorAll(".triage__icon")).map((icon) => icon.getAttribute("data-icon"));
    expect(icons).toEqual(["equipamento", "manutencao", "placa"]);
    // Equipamento: o anel do aparelho de frente, com a mesa atravessando e os pés (opção E2, escolhida em 2026-12-17).
    const equipamento = region.querySelector('[data-icon="equipamento"]')!;
    expect(equipamento.querySelectorAll("circle")).toHaveLength(2);
    expect(equipamento.querySelector("circle")).toHaveAttribute("cx", "24");
    expect(equipamento.querySelectorAll("rect")).toHaveLength(1);
    for (const icon of region.querySelectorAll(".triage__icon")) {
      expect(icon).toHaveAttribute("aria-hidden", "true");
      // O ícone fica numa placa de fundo laranja claro, não solto no cartão (2026-12-16, "pode ser melhor").
      expect(icon.parentElement).toHaveClass("triage__badge");
    }
    expect(region.querySelector(".triage__shape, .triage__node")).toBeNull();
    expect(within(region).getByText("Etapa: Escolha", { exact: false })).toBeInTheDocument();
  });
});
