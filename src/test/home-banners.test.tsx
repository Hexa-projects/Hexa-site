import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HomeBanners from "@/components/home/HomeBanners";
import { homeBanners } from "@/data/banners";

const originalMatchMedia = window.matchMedia;

const mockMedia = (reduced: boolean) => {
  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion: reduce"),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
};

// O jsdom não tem PointerEvent: um MouseEvent com o nome do evento leva o clientX (pointerType fica indefinido, ou seja, não é mouse).
const pointer = (target: Element, type: string, clientX: number) =>
  fireEvent(target, new MouseEvent(type, { bubbles: true, clientX }));

const setup = () =>
  render(
    <MemoryRouter>
      <HomeBanners />
    </MemoryRouter>,
  );

const visibleTitle = () => {
  const slides = document.querySelectorAll<HTMLElement>('[aria-roledescription="slide"]');
  const shown = [...slides].filter((s) => s.getAttribute("aria-hidden") !== "true");
  expect(shown).toHaveLength(1);
  return shown[0].querySelector("h2")?.textContent;
};

describe("HomeBanners", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockMedia(false);
  });
  afterEach(() => {
    vi.useRealTimers();
    window.matchMedia = originalMatchMedia;
    Object.defineProperty(document, "hidden", { configurable: true, value: false });
  });

  it("renderiza 7 slides, só o primeiro ativo, com um h1 oculto e h2 em todos os slides", () => {
    setup();
    expect(document.querySelectorAll('[aria-roledescription="slide"]')).toHaveLength(7);
    expect(screen.getByRole("region", { name: "Destaques" })).toHaveAttribute("aria-roledescription", "carrossel");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Ressonância magnética, instalação e manutenção");
    expect(document.querySelectorAll("h1")).toHaveLength(1);
    expect(visibleTitle()).toBe("Carreta da Saúde");
    const link = screen.getByRole("link", { name: /Conheça a unidade móvel$/ });
    expect(link).toHaveAttribute("href", "/solucoes/unidade-movel");
    expect(screen.getByRole("link", { name: /Conheça a linha$/, hidden: true })).toHaveAttribute("href", "/solucoes/ressonancia-magnetica");
  });

  it("troca sozinho a cada 7 s", () => {
    setup();
    act(() => void vi.advanceTimersByTime(7000));
    expect(visibleTitle()).toBe("Ressonância magnética aberta Esaote");
  });

  it("Pausar para a troca e anuncia o estado", () => {
    setup();
    const button = screen.getByRole("button", { name: "Pausar" });
    expect(button).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(button);
    const resume = screen.getByRole("button", { name: "Retomar" });
    expect(resume).toHaveAttribute("aria-pressed", "true");
    act(() => void vi.advanceTimersByTime(14000));
    expect(visibleTitle()).toBe("Carreta da Saúde");
  });

  it("Próximo no último volta ao primeiro; Anterior no primeiro vai ao último", () => {
    setup();
    fireEvent.click(screen.getByRole("button", { name: "Anterior" }));
    expect(visibleTitle()).toBe("Laboratório próprio de reparo");
    fireEvent.click(screen.getByRole("button", { name: "Próximo" }));
    expect(visibleTitle()).toBe("Carreta da Saúde");
  });

  it("pontos levam ao destaque e marcam o atual", () => {
    setup();
    fireEvent.click(screen.getByRole("button", { name: "Ir para o destaque 4" }));
    expect(visibleTitle()).toBe("Bombas injetoras de contraste");
    expect(screen.getByRole("button", { name: "Ir para o destaque 4" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Ir para o destaque 1" })).not.toHaveAttribute("aria-current");
  });

  it("movimento reduzido: não troca sozinho e começa pausado", () => {
    mockMedia(true);
    setup();
    expect(screen.getByRole("button", { name: "Retomar" })).toHaveAttribute("aria-pressed", "true");
    act(() => void vi.advanceTimersByTime(14000));
    expect(visibleTitle()).toBe("Carreta da Saúde");
  });

  it("pausa com o mouse ou o foco dentro e retoma ao sair", () => {
    setup();
    const region = screen.getByRole("region", { name: "Destaques" });
    fireEvent.mouseEnter(region);
    act(() => void vi.advanceTimersByTime(14000));
    expect(visibleTitle()).toBe("Carreta da Saúde");
    fireEvent.mouseLeave(region);
    act(() => void vi.advanceTimersByTime(7000));
    expect(visibleTitle()).toBe("Ressonância magnética aberta Esaote");
    fireEvent.focus(screen.getByRole("button", { name: "Próximo" }));
    act(() => void vi.advanceTimersByTime(14000));
    expect(visibleTitle()).toBe("Ressonância magnética aberta Esaote");
  });

  it("não troca com a aba oculta", () => {
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    setup();
    act(() => void vi.advanceTimersByTime(21000));
    expect(visibleTitle()).toBe("Carreta da Saúde");
    Object.defineProperty(document, "hidden", { configurable: true, value: false });
    act(() => void vi.advanceTimersByTime(7000));
    expect(visibleTitle()).toBe("Ressonância magnética aberta Esaote");
  });

  it("limpa os timers ao desmontar", () => {
    const { unmount } = setup();
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("nenhum slide tem legenda sobre a imagem; alt da tabela e nenhum texto na imagem", () => {
    setup();
    expect(screen.queryByText("Cena ilustrativa criada com IA")).toBeNull();
    expect(document.querySelector(".banners figcaption")).toBeNull();
    const slides = document.querySelectorAll<HTMLElement>('[aria-roledescription="slide"]');
    homeBanners.forEach((banner, i) => {
      const img = slides[i].querySelector("img")!;
      expect(img).toHaveAttribute("alt", banner.alt);
      if (banner.image) {
        // Imagem própria (carreta): paisagem 16:9 com as medidas declaradas.
        expect(img).toHaveAttribute("width", String(banner.image.width));
        expect(img).toHaveAttribute("height", String(banner.image.height));
        expect(img.getAttribute("srcset")).toContain(`${banner.image.lg} ${banner.image.width}w`);
        expect(slides[i].querySelector("source")).toHaveAttribute("srcset", banner.image.mobile);
      } else {
        expect(img).toHaveAttribute("width", "2400");
        expect(img).toHaveAttribute("height", "1018");
        expect(img.getAttribute("srcset")).toContain(`/media/home/banners/${banner.id}-2400.webp 2400w`);
        expect(slides[i].querySelector("source")).toHaveAttribute("srcset", `/media/home/banners/${banner.id}-m.webp`);
      }
      expect(slides[i]).toHaveAttribute("aria-label", `${i + 1} de 7`);
    });
    expect(slides[0].querySelector("img")).toHaveAttribute("fetchpriority", "high");
    expect(slides[1].querySelector("img")).toHaveAttribute("loading", "eager");
    expect(slides[2].querySelector("img")).toHaveAttribute("loading", "lazy");
    expect(slides[6].querySelector("img")).toHaveAttribute("loading", "lazy");
  });

  it("slides inativos ficam inertes e fora da árvore de acessibilidade; o ativo leva a classe de ativo", () => {
    setup();
    const slides = document.querySelectorAll<HTMLElement>('[aria-roledescription="slide"]');
    expect(slides[0]).toHaveClass("is-active");
    expect(slides[0]).not.toHaveAttribute("inert");
    expect(slides[0]).toHaveAttribute("aria-hidden", "false");
    expect(slides[0]).not.toHaveAttribute("hidden");
    [...slides].slice(1).forEach((slide) => {
      expect(slide).toHaveAttribute("aria-hidden", "true");
      expect(slide).toHaveAttribute("inert");
      expect(slide).not.toHaveAttribute("hidden");
      expect(slide).not.toHaveClass("is-active");
    });
  });

  it("todos os títulos dos slides são h2 com banners__title e o h1 continua único depois das trocas", () => {
    setup();
    const titles = document.querySelectorAll(".banners__title");
    expect(titles).toHaveLength(7);
    titles.forEach((title) => expect(title.tagName).toBe("H2"));
    act(() => void vi.advanceTimersByTime(7000));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    act(() => void vi.advanceTimersByTime(7000));
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("setas do teclado trocam o destaque", () => {
    setup();
    const region = screen.getByRole("region", { name: "Destaques" });
    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(visibleTitle()).toBe("Ressonância magnética aberta Esaote");
    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expect(visibleTitle()).toBe("Carreta da Saúde");
  });

  it("arrastar 40 px troca; menos que isso não", () => {
    setup();
    const region = screen.getByRole("region", { name: "Destaques" });
    pointer(region, "pointerdown", 300);
    pointer(region, "pointerup", 280);
    expect(visibleTitle()).toBe("Carreta da Saúde");
    pointer(region, "pointerdown", 300);
    pointer(region, "pointerup", 250);
    expect(visibleTitle()).toBe("Ressonância magnética aberta Esaote");
    pointer(region, "pointerdown", 100);
    pointer(region, "pointerup", 160);
    expect(visibleTitle()).toBe("Carreta da Saúde");
  });

  it("a região de anúncio só é educada quando a troca veio do usuário", () => {
    setup();
    const live = () => document.querySelector("[aria-live]")!;
    expect(live()).toHaveAttribute("aria-live", "off");
    act(() => void vi.advanceTimersByTime(7000));
    expect(live()).toHaveAttribute("aria-live", "off");
    fireEvent.click(screen.getByRole("button", { name: "Próximo" }));
    expect(live()).toHaveAttribute("aria-live", "polite");
    expect(within(live() as HTMLElement).getByRole("heading", { name: "Radiografia digital" })).toBeInTheDocument();
  });
});

describe("banner do Careverse (2026-12-16)", () => {
  it("o banner de IA dá ênfase ao Careverse, com link para a página oficial e as três imagens", async () => {
    const { homeBanners } = await import("@/data/banners");
    const fs = await import("node:fs");
    const path = await import("node:path");
    expect(homeBanners.map((b) => b.id)).toEqual(["carreta", "rm", "raiox", "injetora", "careverse", "vet", "lab"]);
    const banner = homeBanners.find((b) => b.id === "careverse")!;
    expect(banner).toMatchObject({ title: "Careverse Digital Heart™", href: "/solucoes/careverse", cta: "Conheça o Careverse" });
    expect(banner.lead).toMatch(/análise coronariana/);
    expect(banner.alt).toMatch(/Careverse/);
    for (const size of ["1200", "2400", "m"]) {
      expect(fs.existsSync(path.join(process.cwd(), "public/media/home/banners", `careverse-${size}.webp`)), size).toBe(true);
    }
  });
});
