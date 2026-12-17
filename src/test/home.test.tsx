import { fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Index from "@/pages/Index";
import { homeBanners } from "@/data/banners";
import { triage, whatsappHref } from "@/data/home";

const renderHome = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/"]}>
        <Index />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("home", () => {
  it("abre com um único título principal, oculto, e o primeiro destaque como h2", () => {
    renderHome();
    const titles = screen.getAllByRole("heading", { level: 1 });
    expect(titles).toHaveLength(1);
    expect(titles[0]).toHaveTextContent("Ressonância magnética, instalação e manutenção");
    expect(screen.getByRole("heading", { level: 2, name: homeBanners[0].title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: homeBanners[0].cta })).toHaveAttribute("href", homeBanners[0].href);
  });

  it("organiza as seções na ordem da história", () => {
    renderHome();
    const sectionTitles = within(screen.getByRole("main"))
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent);
    expect(sectionTitles).toEqual([
      homeBanners[0].title,
      "Ressonância onde não há ressonância",
      "Comece pelo seu caso",
      "Quem vende também instala e conserta",
      "Especialidades",
      "Serviços",
      "Marcas com que trabalhamos",
      "Quem já trabalhou com a gente",
      "Fale com a equipe certa",
    ]);
  });

  it("cada caminho de contato abre o formulário com a mensagem certa para o WhatsApp", () => {
    renderHome();
    const region = screen.getByRole("region", { name: "Fale com a equipe certa" });
    for (const path of triage) {
      const button = within(region).getByRole("button", { name: new RegExp(`${path.title}.*Falar com a equipe`, "i") });
      expect(button).toHaveAttribute("aria-haspopup", "dialog");
      expect(button).toHaveAttribute("data-message", path.whatsappText);
    }
  });

  it("carrega os vídeos de prova só quando pedidos, com pôster", () => {
    renderHome();
    const region = screen.getByRole("region", { name: "Quem já trabalhou com a gente" });
    const videos = region.querySelectorAll("video");
    expect(videos).toHaveLength(2);
    for (const video of videos) {
      expect(video).toHaveAttribute("preload", "none");
      expect(video.getAttribute("poster")).toMatch(/\.webp$/);
    }
  });
});
