import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import App from "@/App";
import MobileUnitSpotlight from "@/components/home/MobileUnitSpotlight";
import { homeBanners } from "@/data/banners";
import { navigation } from "@/data/navigation";
import { canonicalUrl, publicRoutes } from "@/data/routes";
import { mobileUnit, mobileUnitRoute, mobileUnitSpotlight, mobileUnitTopic } from "@/data/pages/mobileUnit";

afterEach(cleanup);

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), file), "utf8");

// O App traz o próprio BrowserRouter: a rota vem do histórico.
const renderAt = (url: string) => {
  window.history.pushState({}, "", url);
  return render(<App />);
};

describe("Carreta da Saúde: dados", () => {
  it("o slide da carreta é o primeiro do carrossel e leva à página", () => {
    expect(homeBanners[0]).toMatchObject({
      id: "carreta",
      title: "Carreta da Saúde",
      lead: "Unidade móvel de ressonância magnética: o exame vai até a cidade.",
      cta: "Conheça a unidade móvel",
      href: "/solucoes/unidade-movel",
    });
    expect(homeBanners[0].image?.lg).toMatch(/^\/media\/carreta\/.*\.webp$/);
    expect(mobileUnitRoute).toBe("/solucoes/unidade-movel");
  });

  it("a rota está nas rotas públicas e no sitemap, antes de qualquer :slug", () => {
    expect(publicRoutes).toContain("/solucoes/unidade-movel");
    expect(read("public/sitemap.xml")).toContain("<loc>https://www.hexamedical.com.br/solucoes/unidade-movel</loc>");
  });

  it("o menu ganha a aba Unidade Móvel, entre a Ressonância Magnética e a HexAI", () => {
    const labels = navigation.map((item) => item.label);
    expect(labels.indexOf("Unidade Móvel")).toBe(labels.indexOf("Ressonância Magnética") + 1);
    expect(labels.indexOf("HexAI")).toBe(labels.indexOf("Unidade Móvel") + 1);
    expect(navigation.find((item) => item.label === "Unidade Móvel")!.href).toBe("/solucoes/unidade-movel");
  });

  it("nenhum texto traz número de paciente, nome de cliente ou promessa", () => {
    const all = JSON.stringify([mobileUnit, mobileUnitSpotlight, homeBanners[0]]);
    expect(all).not.toMatch(/Pedra Branca|Futuremed|Santa In[eê]s|Sert[aã]o|Brusque|InMED|Unirad/i);
    expect(all).not.toMatch(/\d+\s*(pacientes|cidades|exames)/i);
    expect(all).not.toMatch(/primeira blindagem|sem claustrofobia|previne|garantid/i);
  });
});

describe("Carreta da Saúde: bloco da home", () => {
  const setup = () =>
    render(
      <HelmetProvider>
        <MemoryRouter>
          <MobileUnitSpotlight />
        </MemoryRouter>
      </HelmetProvider>,
    );

  it("tem o título, os fatos e o vídeo sem pré-carga, com capa e controles", () => {
    const { container } = setup();
    const region = screen.getByRole("region", { name: "Ressonância onde não há ressonância" });
    expect(region).toHaveTextContent("Magnifico Open");
    expect(region).toHaveTextContent("0,4 T");
    expect(region).toHaveTextContent("sem hélio");
    expect(region).toHaveTextContent("Hexamedical monta e vende");
    const video = container.querySelector("video")!;
    expect(video).toHaveAttribute("preload", "none");
    expect(video).toHaveAttribute("poster", "/media/carreta/carreta-da-saude-video-capa-1080.webp");
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("width", "1920");
    expect(video).toHaveAttribute("height", "1080");
    expect(video.querySelector("source")).toHaveAttribute("src", "/media/carreta/carreta-da-saude-30s-1080.mp4");
    expect(video.querySelector("source")).toHaveAttribute("type", "video/mp4");
  });

  it("o botão abre o formulário com o assunto Carreta da Saúde e o link leva à página", () => {
    setup();
    const link = screen.getByRole("link", { name: /Ver a unidade móvel/ });
    expect(link).toHaveAttribute("href", "/solucoes/unidade-movel");
    fireEvent.click(screen.getByRole("button", { name: /Levar a unidade móvel para a minha região/ }));
    const dialog = document.querySelector("dialog")!;
    expect(dialog).toHaveAttribute("open");
    expect(within(dialog).getByRole("heading", { level: 2 })).toBeInTheDocument();
    expect((within(dialog).getByRole("combobox", { name: /Assunto/ }) as HTMLSelectElement).value).toBe("comprar");
    expect(screen.getByRole("button", { name: /Levar a unidade móvel/ })).toHaveAttribute("data-message", mobileUnitTopic.whatsappText);
    expect(mobileUnitTopic).toMatchObject({
      title: "Carreta da Saúde",
      whatsappText: "Quero conversar sobre a Carreta da Saúde, a unidade móvel de ressonância magnética, para a minha região.",
    });
  });
});

describe("Carreta da Saúde: página", () => {
  it("monta a página com título, canonical, o vídeo institucional no topo e as seções da spec", () => {
    const { container } = renderAt("/solucoes/unidade-movel");
    return screen.findByRole("heading", { level: 1, name: "Carreta da Saúde: ressonância magnética móvel" }, { timeout: 8000 }).then(() => {
      expect(document.title).toContain("Carreta da Saúde: ressonância magnética móvel");
      expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute("href", canonicalUrl("/solucoes/unidade-movel"));
      expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toMatch(/unidade móvel/i);
      // Pedido do Lucas em 2026-12-17: o vídeo institucional da carreta no topo, no lugar da foto, e uma vez só na página.
      const videos = container.querySelectorAll("video");
      expect(videos).toHaveLength(1);
      const video = videos[0];
      expect(video.closest(".page-hero")).not.toBeNull();
      // Formato vitrine (pedido de 2026-12-17, "igual a Apple"): texto no alto e o vídeo grande embaixo, na largura toda.
      const hero = video.closest(".page-hero")!;
      expect(hero).toHaveClass("page-hero--showcase");
      const copy = hero.querySelector(".page-hero__copy")!;
      expect(copy.compareDocumentPosition(video) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(video.querySelector("source")).toHaveAttribute("src", "/media/carreta/carreta-da-saude-30s-1080.mp4");
      expect(video).toHaveAttribute("poster", "/media/carreta/carreta-da-saude-video-capa-1080.webp");
      expect(video).toHaveAttribute("loop");
      expect(video).toHaveAttribute("playsinline");
      expect(video.muted).toBe(true);
      expect(screen.getByRole("button", { name: /Pausar vídeo|Tocar vídeo/ })).toBeInTheDocument();
      expect(screen.queryByRole("heading", { level: 2, name: "A Carreta da Saúde em vídeo" })).toBeNull();
      for (const title of ["Para quem é", "O que vai a bordo", "Quem faz", "Como funciona", "Perguntas frequentes"]) {
        expect(screen.getByRole("heading", { level: 2, name: title })).toBeInTheDocument();
      }
      const text = container.querySelector(".page")!.textContent!;
      for (const fact of ["0,4 T", "sem hélio", "blindagem de radiofrequência retrátil", "BrasilTruck", "Job Dianno", "MRInsite", "Hexamedical"]) {
        expect(text).toContain(fact);
      }
      expect(text).not.toMatch(/Pedra Branca|Futuremed/);
      // O fechamento fala da unidade móvel, não da sala de uma clínica.
      expect(text).not.toMatch(/projeto da sala/i);
      expect(screen.getAllByRole("button", { name: /Pedir proposta da unidade móvel/ }).length).toBeGreaterThan(0);
    });
  });

  it("Para quem é vira cartões com ícone e O que vai a bordo mostra as fotos reais da unidade", async () => {
    // Pedido do Lucas em 2026-12-18 ("isso aqui está péssimo"): as duas seções eram listas soltas de marcadores.
    const { container } = renderAt("/solucoes/unidade-movel");
    await screen.findByRole("heading", { level: 1, name: "Carreta da Saúde: ressonância magnética móvel" }, { timeout: 8000 });
    const audience = container.querySelector("#para-quem-e")!;
    const cards = audience.querySelectorAll(".unit-audience__item");
    expect(cards).toHaveLength(4);
    cards.forEach((card) => expect(card.querySelector("svg")).not.toBeNull());
    expect(audience.querySelector(".page-points")).toBeNull();

    const onBoard = container.querySelector("#a-bordo")!;
    expect(onBoard.querySelector(".page-points")).toBeNull();
    const figures = onBoard.querySelectorAll(".unit-board__item");
    expect(figures).toHaveLength(3);
    const srcs = Array.from(onBoard.querySelectorAll("img")).map((img) => img.getAttribute("src"));
    expect(srcs).toEqual(["/media/carreta/a-bordo-magnifico.webp", "/media/carreta/a-bordo-blindagem.webp", "/media/carreta/a-bordo-controle.webp"]);
    onBoard.querySelectorAll("img").forEach((img) => {
      expect(img.getAttribute("alt")!.length).toBeGreaterThan(20);
      expect(img).toHaveAttribute("loading", "lazy");
    });
    const titles = Array.from(onBoard.querySelectorAll("h3")).map((h) => h.textContent);
    expect(titles).toEqual(["Magnifico Open, da Esaote", "Blindagem de radiofrequência retrátil", "Sala de controle"]);
  });

  it("na vitrine o vídeo nunca passa da altura visível da tela (desktop)", () => {
    // Pedido do Lucas em 2026-12-19: em 1920×850 o vídeo tinha 936 px de altura e nunca cabia inteiro na tela.
    const css = read("src/styles/page.css");
    const rule = css.slice(css.indexOf(".page-hero--showcase .page-hero__media {"));
    const block = rule.slice(0, rule.indexOf("}"));
    expect(block).toMatch(/100svh/);
    expect(block).toMatch(/16 \/ 9/);
  });

  it("o hub de soluções tem o cartão da unidade móvel", async () => {
    renderAt("/solucoes");
    const heading = await screen.findByRole("heading", { level: 3, name: "Unidade móvel (Carreta da Saúde)" }, { timeout: 8000 });
    expect(heading.closest("a")).toHaveAttribute("href", "/solucoes/unidade-movel");
  });
});
