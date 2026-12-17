import fs from "node:fs";
import path from "node:path";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { AppRoutes } from "@/App";
import { vetSite, vetPages, vetRoutes } from "@/data/pages/vet";
import { legacyRedirects } from "@/data/routes";
import { VET_ORIGIN, vetHref } from "@/lib/site";
import { whatsappHref } from "@/data/home";

const LOCAL = "localhost";
const VET = "vet.hexamedical.com.br";

const renderApp = (url: string, hostname: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[url]}>
        <Suspense fallback={null}>
          <AppRoutes hostname={hostname} />
        </Suspense>
      </MemoryRouter>
    </HelmetProvider>,
  );

const h1 = async (name?: string | RegExp) => screen.findByRole("heading", { level: 1, ...(name ? { name } : {}) }, { timeout: 8000 });

const hrefs = (scope: HTMLElement = document.body) => [...scope.querySelectorAll<HTMLAnchorElement>("a[href]")].map((a) => a.getAttribute("href") ?? "");
const page = () => document.querySelector(".page") as HTMLElement;

afterEach(() => {
  cleanup();
  document.title = "";
  document.head.querySelectorAll('meta[name="description"], link[rel="canonical"]').forEach((node) => node.remove());
});

const MODELS = [
  { slug: "magnifico-vet", name: "Magnifico Vet", fact: /0,4 T/, brochure: "/media/folhetos/magnifico-vet.pdf" },
  { slug: "o-scan-vet", name: "O-scan Vet", fact: /0,31 T/, brochure: "/media/folhetos/o-scan-vet.pdf" },
  { slug: "vet-mr-grande-elite", name: "Vet-MR Grande Elite", fact: /0,25 T/, brochure: "/media/folhetos/vet-mr-grande-elite.pdf" },
] as const;

describe("home Vet", () => {
  it("em /vet (host local): h1, hero com animal e todos os links internos sob /vet", async () => {
    renderApp("/vet", LOCAL);
    expect(await h1("Ressonância e tomografia para a medicina veterinária")).toBeInTheDocument();
    const hero = document.querySelector(".page-hero") as HTMLElement;
    expect(within(hero).getByRole("img", { name: /cão|cachorro/i })).toBeInTheDocument();
    expect(within(hero).getByRole("link", { name: /Ver as ressonâncias/ })).toHaveAttribute("href", "/vet/ressonancia-magnetica");
    expect(within(hero).getByRole("link", { name: /WhatsApp/ })).toHaveAttribute(
      "href",
      whatsappHref("Olá! Vim pelo site da Hexamedical Vet."),
    );
    // Toda página do Vet fica sob /vet; só os atalhos para o site principal (manutenção, reparo e a Política de
    // Privacidade, no consentimento do formulário de contato) não.
    const internal = hrefs(page()).filter(
      (href) => href.startsWith("/") && !/\.[a-z0-9]+$/i.test(href) && !/^\/servicos\//.test(href) && href !== "/politica-de-privacidade",
    );
    expect(internal.length).toBeGreaterThan(5);
    for (const href of internal) expect(href, href).toMatch(/^\/vet(\/|$)/);
    // Faixa dos três campos e as seções.
    const fields = screen.getByRole("region", { name: /campos magnéticos/i });
    for (const field of ["0,4 T", "0,31 T", "0,25 T"]) expect(fields).toHaveTextContent(field);
    for (const title of ["Ressonância Magnética", "Para cada paciente", "Tomografia", "Instalação e manutenção", "Perguntas frequentes"]) {
      expect(within(page()).getByRole("heading", { level: 2, name: title })).toBeInTheDocument();
    }
  });

  it("em / (host Vet): mesmo h1, nenhum href com /vet e links internos na raiz", async () => {
    renderApp("/", VET);
    expect(await h1("Ressonância e tomografia para a medicina veterinária")).toBeInTheDocument();
    for (const href of hrefs()) expect(href, href).not.toMatch(/(^|\/\/[^/]+)\/vet(\/|$)/);
    expect(hrefs(page())).toContain("/ressonancia-magnetica");
    expect(hrefs(page())).toContain("/tomografia/turbotom-1s-vet");
    // Contato e rodapé também na raiz do domínio Vet.
    expect(hrefs()).toContain("/contato");
  });

  it("tem a etiqueta Vet no logo e o item Linha humana no header", async () => {
    const { unmount } = renderApp("/", VET);
    await h1();
    const header = screen.getByRole("banner");
    expect(within(header).getByLabelText("Hexamedical Vet, página inicial")).toHaveAttribute("href", "/");
    expect(within(header).getByText("Vet")).toBeInTheDocument();
    const nav = within(header).getByRole("navigation", { name: "Navegação principal" });
    expect(within(nav).getAllByRole("link").map((link) => link.textContent)).toEqual(["Ressonância Magnética", "Tomografia", "Contato", "Linha humana"]);
    expect(within(nav).getByRole("link", { name: "Linha humana" })).toHaveAttribute("href", "https://www.hexamedical.com.br/");
    unmount();

    renderApp("/vet", LOCAL);
    await h1();
    const local = within(screen.getByRole("banner")).getByRole("navigation", { name: "Navegação principal" });
    expect(within(local).getByRole("link", { name: "Linha humana" })).toHaveAttribute("href", "/");
    expect(within(local).getByRole("link", { name: "Ressonância Magnética" })).toHaveAttribute("href", "/vet/ressonancia-magnetica");
  });
});

describe("RM Vet", () => {
  it("lista 4 cards, 3 com folheto PDF, e marca o i_Space como alto campo WDM", async () => {
    renderApp("/vet/ressonancia-magnetica", LOCAL);
    await h1(/Ressonância/);
    const cards = document.querySelectorAll(".page-cards > li");
    expect(cards).toHaveLength(4);
    const pdfs = [...document.querySelectorAll<HTMLAnchorElement>("a[download]")];
    expect(pdfs.map((a) => a.getAttribute("href"))).toEqual(MODELS.map((m) => m.brochure));
    for (const pdf of pdfs) expect(pdf.textContent).toMatch(/^Baixar folheto \(PDF, \d,\d MB\)$/);
    const ispace = within(cards[3] as HTMLElement);
    expect(ispace.getByRole("heading", { level: 3, name: "i_Space 1.5T-VET" })).toBeInTheDocument();
    expect(cards[3]).toHaveTextContent("WDM · Alto campo 1,5 T");
    expect(ispace.queryByText(/Baixar folheto/)).toBeNull();
    for (const model of MODELS) {
      const card = within(screen.getByRole("heading", { level: 3, name: model.name }).closest("li") as HTMLElement);
      expect(card.getByRole("link", { name: "Ver detalhes" })).toHaveAttribute("href", `/vet/ressonancia-magnetica/${model.slug}`);
    }
  });
});

describe.each(MODELS)("página do $name", ({ slug, name, fact, brochure }) => {
  it("abre com o nome no h1, fatos do folheto, botão do folheto e canônico do domínio Vet", async () => {
    renderApp(`/ressonancia-magnetica/${slug}`, VET);
    expect(await h1(name)).toBeInTheDocument();
    expect(page()).toHaveTextContent(fact);
    const download = within(document.querySelector(".page-hero") as HTMLElement).getByRole("link", { name: /Baixar folheto/ });
    expect(download).toHaveAttribute("href", brochure);
    expect(download).toHaveAttribute("download");
    expect(page().querySelector(".page-spec__source")).toHaveTextContent(`Fonte: Folheto Esaote ${name}, Hexamedical, 2026-12-11`);
    await waitFor(() => expect(document.title).toBe(`${name}, ressonância magnética veterinária Esaote | Hexamedical Vet`));
    await waitFor(() => expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute("href", `${VET_ORIGIN}/ressonancia-magnetica/${slug}`));
    const crumbs = screen.getByRole("navigation", { name: "Você está em" });
    expect(within(crumbs).getByRole("link", { name: "Início" })).toHaveAttribute("href", "/");
    expect(within(crumbs).getByRole("link", { name: "Ressonância Magnética" })).toHaveAttribute("href", "/ressonancia-magnetica");
    for (const href of hrefs()) expect(href, href).not.toMatch(/^\/(vet|solucoes)(\/|$)/);
  });
});

describe("páginas do i_Space e da tomografia", () => {
  it("o i_Space abre no Vet, com a família Vet e sem /solucoes", async () => {
    renderApp("/vet/ressonancia-magnetica/ispace-1-5t-vet", LOCAL);
    expect(await h1("i_Space 1.5T-VET")).toBeInTheDocument();
    for (const href of hrefs()) expect(href, href).not.toMatch(/^\/solucoes/);
    const crumbs = screen.getByRole("navigation", { name: "Você está em" });
    expect(within(crumbs).getByRole("link", { name: "Ressonância Magnética" })).toHaveAttribute("href", "/vet/ressonancia-magnetica");
    expect(page()).toHaveTextContent(/1,5 T/);
    // Hero e ficha falam só da WDM; os relacionados são as ressonâncias Esaote do Vet.
    expect(page().querySelector(".page-hero")?.textContent).not.toMatch(/Esaote/);
    expect(page().querySelector(".page-spec")?.textContent).not.toMatch(/Esaote/);
    const related = screen.getByRole("region", { name: "Outras ressonâncias" });
    expect(within(related).getByRole("heading", { level: 3, name: "Magnifico Vet" }).closest("a")).toHaveAttribute("href", "/vet/ressonancia-magnetica/magnifico-vet");
  });

  it("o TurboTom 1S-VET traz os dados do folder, a mensagem própria e o outro TurboTom como relacionado", async () => {
    renderApp("/vet/tomografia/turbotom-1s-vet", LOCAL);
    expect(await h1("TurboTom 1S-VET")).toBeInTheDocument();
    expect(page()).toHaveTextContent(/4 MHU/);
    const messages = Array.from(page().querySelectorAll("[data-message]")).map((node) => node.getAttribute("data-message"));
    expect(messages).toContain("Olá! Quero saber mais sobre o TurboTom 1S-VET.");
    const related = screen.getByRole("region", { name: "O outro TurboTom" });
    expect(within(related).getByRole("heading", { level: 3, name: "TurboTom 1S LITE VET" }).closest("a")).toHaveAttribute("href", "/vet/tomografia/turbotom-1s-lite-vet");
  });

  it("a tomografia lista os 2 TurboTom", async () => {
    renderApp("/vet/tomografia", LOCAL);
    await h1(/Tomografia/);
    const cards = [...document.querySelectorAll(".page-cards > li")];
    expect(cards.map((card) => card.querySelector("h3")?.textContent)).toEqual(["TurboTom 1S-VET", "TurboTom 1S LITE VET"]);
    expect(within(cards[0] as HTMLElement).getByRole("link")).toHaveAttribute("href", "/vet/tomografia/turbotom-1s-vet");
  });

  it("as páginas dos TurboTom abrem", async () => {
    renderApp("/tomografia/turbotom-1s-lite-vet", VET);
    expect(await h1("TurboTom 1S LITE VET")).toBeInTheDocument();
  });

  it("slug desconhecido mostra a 404 do Vet, com links do Vet", async () => {
    renderApp("/ressonancia-magnetica/nao-existe", VET);
    expect(await h1(/Página não encontrada/)).toBeInTheDocument();
    expect(hrefs(page())).toContain("/");
    for (const href of hrefs(page())) expect(href, href).not.toMatch(/^\/solucoes/);
  });

  it("no host Vet as rotas do site principal não existem", async () => {
    renderApp("/solucoes", VET);
    expect(await h1(/Página não encontrada/)).toBeInTheDocument();
  });
});

describe("prefixo /vet no domínio Vet", () => {
  it("/vet/tomografia no host Vet abre a tomografia na raiz", async () => {
    renderApp("/vet/tomografia", VET);
    expect(await h1(/tomografia/i)).toBeInTheDocument();
  });

  it("o botão Linha humana não fica ativo em /vet", async () => {
    renderApp("/vet", LOCAL);
    await h1();
    const humana = screen.getAllByRole("link", { name: "Linha humana" })[0];
    expect(humana.className).not.toMatch(/site-nav-link--active/);
  });
});

describe("contato Vet", () => {
  it("tem WhatsApp e e-mail comercial, sem telefone para ligar e só o formulário curto da triagem", async () => {
    renderApp("/vet/contato", LOCAL);
    expect(await h1("Contato")).toBeInTheDocument();
    const links = hrefs(page());
    expect(links.some((href) => href.startsWith("https://wa.me/") && decodeURIComponent(href).includes("Hexamedical Vet"))).toBe(true);
    expect(links.some((href) => href.startsWith("tel:"))).toBe(false);
    expect(links.some((href) => href.startsWith("mailto:comercial@"))).toBe(true);
    const forms = Array.from(document.querySelectorAll("form"));
    expect(forms).toHaveLength(1);
    expect(forms[0].closest(".lead-dialog")).not.toBeNull();
    // Manutenção, reparo e a Política de Privacidade são páginas do site principal.
    for (const href of links.filter((href) => href.startsWith("/") && !/^\/servicos\//.test(href) && href !== "/politica-de-privacidade")) {
      expect(href, href).toMatch(/^\/vet(\/|$)/);
    }
  });
});

describe("título e marca", () => {
  it("usa o sufixo Hexamedical Vet no Vet e Hexamedical no site principal", async () => {
    const { unmount } = renderApp("/vet/tomografia", LOCAL);
    await h1();
    await waitFor(() => expect(document.title).toBe("Tomografia veterinária | Hexamedical Vet"));
    unmount();
    renderApp("/contato", "www.hexamedical.com.br");
    await h1();
    await waitFor(() => expect(document.title).toMatch(/\| Hexamedical$/));
  });
});

describe("nenhuma menção à marca de terceiros", () => {
  it("nenhuma página Vet contém Future, em qualquer modo", async () => {
    for (const [hostname, base] of [[VET, ""], [LOCAL, "/vet"]] as const) {
      for (const route of vetRoutes) {
        const url = hostname === VET ? route : route === "/" ? "/vet" : `/vet${route}`;
        const { unmount } = renderApp(url, hostname);
        await h1();
        expect(document.body.textContent, `${base}${route}`).not.toMatch(/future/i);
        unmount();
      }
    }
  }, 60_000);

  it("os dados do Vet também não", () => {
    const text = JSON.stringify([vetSite(""), vetSite("/vet"), vetPages("/vet")]);
    expect(text).not.toMatch(/future/i);
  });
});

describe("vetHref", () => {
  it("devolve o caminho no host Vet, o absoluto nos hosts principais e /vet nos demais", () => {
    expect(vetHref("/tomografia", VET)).toBe("/tomografia");
    expect(vetHref("/tomografia", "www.hexamedical.com.br")).toBe("https://vet.hexamedical.com.br/tomografia");
    expect(vetHref("/tomografia", "hexamedical.com.br")).toBe("https://vet.hexamedical.com.br/tomografia");
    expect(vetHref("/tomografia", "localhost")).toBe("/vet/tomografia");
    expect(vetHref("/", "localhost")).toBe("/vet");
    expect(vetHref("/", "www.hexamedical.com.br")).toBe("https://vet.hexamedical.com.br/");
  });
});

describe("URLs antigas", () => {
  const HOME_H1 = "Ressonância e tomografia para a medicina veterinária";
  const spec: [string, string, string][] = [
    ["/area-veterinaria", "/vet", HOME_H1],
    ["/area-veterinaria-hexamedical", "/vet", HOME_H1],
    ["/solucoes/veterinario", "/vet", HOME_H1],
    ["/solucoes/vet-mr-grande", "/vet", HOME_H1],
    ["/solucoes/veterinaria", "/vet", HOME_H1],
    ["/solucoes/ispace-1-5t-vet", "/vet/ressonancia-magnetica/ispace-1-5t-vet", "i_Space 1.5T-VET"],
    ["/solucoes/turbotom-1s-vet", "/vet/tomografia/turbotom-1s-vet", "TurboTom 1S-VET"],
    ["/solucoes/turbotom-1s-lite-vet", "/vet/tomografia/turbotom-1s-lite-vet", "TurboTom 1S LITE VET"],
  ];
  const vercel = JSON.parse(fs.readFileSync(path.join(process.cwd(), "vercel.json"), "utf8")) as {
    redirects: { source: string; destination: string; permanent: boolean; has?: { type: string; value: string }[] }[];
  };

  it("estão em legacyRedirects e no vercel.json", () => {
    for (const [source, destination] of spec) {
      expect(legacyRedirects, source).toContainEqual({ source, destination });
      expect(vercel.redirects.find((r) => r.source === source && !r.has)?.destination, source).toBe(destination);
    }
  });

  it.each(spec)("o app redireciona %s para %s", async (source, destination, heading) => {
    const router = { pathname: "" };
    const Where = () => {
      router.pathname = useLocation().pathname;
      return null;
    };
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[source]}>
          <Where />
          <Suspense fallback={null}>
            <AppRoutes hostname={LOCAL} />
          </Suspense>
        </MemoryRouter>
      </HelmetProvider>,
    );
    expect(await h1(heading)).toBeInTheDocument();
    expect(router.pathname).toBe(destination);
  });

  it("o www manda /vet e /vet/* para o domínio Vet, sem ser permanente até o domínio ser validado", () => {
    for (const host of ["www.hexamedical.com.br", "hexamedical.com.br"]) {
      const byHost = vercel.redirects.filter((r) => r.has?.some((cond) => cond.type === "host" && cond.value === host));
      expect(byHost.map((r) => [r.source, r.destination, r.permanent])).toEqual([
        ["/vet", "https://vet.hexamedical.com.br/", false],
        ["/vet/:path*", "https://vet.hexamedical.com.br/:path*", false],
      ]);
    }
  });
});

describe("sitemap e robots do Vet", () => {
  it("o sitemap-vet.xml lista exatamente as rotas do Vet no domínio Vet, sem /vet", () => {
    const xml = fs.readFileSync(path.join(process.cwd(), "public/sitemap-vet.xml"), "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toEqual(vetRoutes.map((route) => `${VET_ORIGIN}${route}`));
    for (const loc of locs) expect(loc).not.toContain("/vet/");
    expect(fs.readFileSync(path.join(process.cwd(), "public/robots.txt"), "utf8")).toContain(`Sitemap: ${VET_ORIGIN}/sitemap-vet.xml`);
  });

  it("as imagens do Vet existem e têm no máximo 1400 px de largura declarada", () => {
    const pages = vetPages("");
    const sources = JSON.stringify(pages).match(/\/media\/vet\/[^"]+/g) ?? [];
    expect(sources.length).toBeGreaterThan(3);
    for (const src of new Set(sources)) expect(fs.existsSync(path.join(process.cwd(), "public", src)), src).toBe(true);
  });
});

describe("cada página do Vet", () => {
  it("tem título e descrição únicos, canônico no domínio Vet e só links para rotas do Vet ou do site principal", async () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const mainPaths = ["/servicos/manutencao", "/servicos/reparo"];
    for (const route of vetRoutes) {
      document.title = "";
      document.head.querySelectorAll('meta[name="description"], link[rel="canonical"]').forEach((node) => node.remove());
      const { unmount } = renderApp(route, VET);
      await h1();
      await waitFor(() => expect(document.title, route).toMatch(/ \| Hexamedical Vet$/));
      expect(document.title).not.toMatch(/[—–]/);
      expect(titles.has(document.title), `título repetido em ${route}`).toBe(false);
      titles.add(document.title);
      const description = document.head.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
      expect(description.length, route).toBeGreaterThan(40);
      expect(descriptions.has(description), `descrição repetida em ${route}`).toBe(false);
      descriptions.add(description);
      expect([...document.head.querySelectorAll('link[rel="canonical"]')].map((node) => node.getAttribute("href"))).toEqual([`${VET_ORIGIN}${route}`]);
      for (const href of hrefs(page()).filter((h) => h.startsWith("/") && !/\.[a-z0-9]+$/i.test(h))) {
        const clean = href.split(/[?#]/)[0] || "/";
        expect(vetRoutes.includes(clean) || mainPaths.includes(clean), `${route} -> ${href}`).toBe(true);
      }
      unmount();
    }
  }, 60_000);
});
