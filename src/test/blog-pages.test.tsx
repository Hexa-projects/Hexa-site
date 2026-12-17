import fs from "node:fs";
import path from "node:path";
import { render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import BlogIndex from "@/pages/blog/BlogIndex";
import BlogPost from "@/pages/blog/BlogPost";
import { blogPosts, publishedPosts, type BlogPost as BlogPostData } from "@/data/blog";
import { publicRoutes } from "@/data/routes";
import { whatsappHref } from "@/data/home";

const renderAt = (url: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[url]}>
        <Routes>
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );

/** Artigo publicado só no teste: prova que a listagem e a página do post funcionam quando houver texto aprovado. */
const fixture = (slug: string, date: string): BlogPostData => ({
  slug,
  title: `Artigo de teste ${slug}`,
  excerpt: `Resumo do artigo ${slug}.`,
  date,
  category: "Teste",
  image: "/assets/hexa/magnifico-open.jpg",
  imageWidth: 600,
  imageHeight: 500,
  content: [`Primeiro parágrafo de ${slug}.`, `Segundo parágrafo de ${slug}.`],
});
const published = [fixture("mais-antigo", "2024-10-15"), fixture("mais-novo", "2025-05-10"), fixture("do-meio", "2024-12-01")];

const renderWith = (url: string, posts: BlogPostData[]) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[url]}>
        <Routes>
          <Route path="/blog" element={<BlogIndex posts={posts} />} />
          <Route path="/blog/:slug" element={<BlogPost posts={posts} />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );

const SLUGS = ["avancos-ressonancia-coluna", "mitos-e-verdades-ressonancia-magnetica", "ressonancia-magnetica-baixo-campo"];
const words = (blocks: string[]) => blocks.join(" ").replace(/(^| )## /g, " ").split(/\s+/).filter(Boolean).length;

describe("blog: os três artigos do site", () => {
  it("estão publicados (sem rascunho), com os slugs de sempre", () => {
    expect(blogPosts.map((post) => post.slug)).toEqual(SLUGS);
    for (const post of blogPosts) expect(post.draft, post.slug).toBeUndefined();
    expect(publishedPosts.map((post) => post.slug).sort()).toEqual([...SLUGS].sort());
  });

  it("cada um tem de 600 a 900 palavras, intertítulos, fecha com a Hexamedical e lista as fontes com endereço", () => {
    for (const post of blogPosts) {
      const sources = post.content[post.content.length - 1];
      const body = post.content.slice(0, -1);
      expect(sources.startsWith("Fontes: "), post.slug).toBe(true);
      expect(sources.match(/\(https:\/\/[^\s)]+\)/g)?.length ?? 0, post.slug).toBeGreaterThanOrEqual(3);
      expect(words(body), post.slug).toBeGreaterThanOrEqual(600);
      expect(words(body), post.slug).toBeLessThanOrEqual(900);
      expect(body.filter((block) => block.startsWith("## ")).length, post.slug).toBeGreaterThanOrEqual(3);
      expect(body[body.length - 1], post.slug).toMatch(/^A Hexamedical trabalha com a linha de ressonância aberta da Esaote/);
      expect(JSON.stringify(post), post.slug).not.toMatch(/[—–]/);
    }
  });

  it("o índice lista os três, com link para cada página", () => {
    const { container } = renderAt("/blog");
    const list = container.querySelector("#artigos") as HTMLElement;
    for (const post of blogPosts) {
      const link = within(list).getByRole("heading", { level: 3, name: post.title }).closest("a");
      expect(link).toHaveAttribute("href", `/blog/${post.slug}`);
    }
    expect(list).not.toHaveTextContent("em revisão");
  });

  it("a página de cada artigo mostra o título como h1, os intertítulos como h2 e a lista de fontes", () => {
    for (const post of blogPosts) {
      const { container, unmount } = renderAt(`/blog/${post.slug}`);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(post.title);
      const article = container.querySelector("article") as HTMLElement;
      const headings = within(article).getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);
      expect(headings).toEqual(post.content.filter((block) => block.startsWith("## ")).map((block) => block.slice(3)));
      expect(article).not.toHaveTextContent("## ");
      expect(within(article).getByText(/^Fontes: /)).toBeInTheDocument();
      unmount();
    }
  });

  it("os três entram nas rotas públicas e no sitemap, depois de /blog", () => {
    const xml = fs.readFileSync(path.join(process.cwd(), "public/sitemap.xml"), "utf8");
    expect(publicRoutes).toContain("/blog");
    expect(xml).toContain("https://www.hexamedical.com.br/blog</loc>");
    for (const post of blogPosts) {
      expect(publicRoutes).toContain(`/blog/${post.slug}`);
      expect(xml).toContain(`<loc>https://www.hexamedical.com.br/blog/${post.slug}</loc>`);
    }
  });
});

describe("blog: sem artigo publicado ou com rascunho", () => {
  it("o índice vazio mostra o aviso honesto, com caminho para soluções, serviços e a equipe", () => {
    const { container } = renderWith("/blog", []);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const list = container.querySelector("#artigos") as HTMLElement;
    expect(list).toHaveTextContent("Os artigos estão em revisão. Enquanto isso, fale com a equipe.");
    const hrefs = within(list).getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual(["/solucoes", "/servicos"]);
    expect(container.querySelector("#contato")).not.toBeNull();
  });

  it("o endereço de um rascunho mostra a 404 do sistema", () => {
    renderWith("/blog/rascunho", [...published, { ...fixture("rascunho", "2026-01-01"), draft: true }]);
    expect(screen.getByRole("heading", { level: 1, name: "Página não encontrada" })).toBeInTheDocument();
  });
});

describe("blog: índice com artigos publicados", () => {
  const newestFirst = ["mais-novo", "do-meio", "mais-antigo"].map((slug) => published.find((post) => post.slug === slug)!);

  it("lista os posts do mais novo ao mais antigo, com título, resumo e data", () => {
    const { container } = renderWith("/blog", published);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const list = container.querySelector("#artigos") as HTMLElement;
    const titles = within(list)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);
    expect(titles).toEqual(newestFirst.map((post) => post.title));
    for (const post of newestFirst) {
      const link = within(list).getByRole("heading", { level: 3, name: post.title }).closest("a");
      expect(link).toHaveAttribute("href", `/blog/${post.slug}`);
      expect(link).toHaveTextContent(post.excerpt);
    }
    expect(list).not.toHaveTextContent("em revisão");
  });

  it("um rascunho entre os publicados não aparece", () => {
    const { container } = renderWith("/blog", [...published, { ...fixture("rascunho", "2026-01-01"), draft: true }]);
    expect(container).not.toHaveTextContent("Artigo de teste rascunho");
  });
});

describe("blog: post publicado", () => {
  const post = published[0];

  it("mostra título como h1 único, data em time e todos os parágrafos dentro de article", () => {
    const { container } = renderWith(`/blog/${post.slug}`, published);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(post.title);
    const article = container.querySelector("article") as HTMLElement;
    expect(article).toBeInTheDocument();
    const time = article.querySelector("time");
    expect(time).toHaveAttribute("datetime", post.date);
    expect(time?.textContent).toBe("15 de outubro de 2024");
    for (const paragraph of post.content) expect(within(article).getByText(paragraph)).toBeInTheDocument();
  });

  it("lista os outros artigos e fecha com a triagem com a mensagem do artigo", () => {
    const { container } = renderWith(`/blog/${post.slug}`, published);
    const others = container.querySelector("#outros-artigos") as HTMLElement;
    const hrefs = within(others).getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(hrefs.sort()).toEqual(["/blog/do-meio", "/blog/mais-novo"]);
    const text = `Olá! Li o artigo ${post.title} e quero falar com a equipe.`;
    const messages = Array.from(container.querySelectorAll("[data-message]")).map((node) => node.getAttribute("data-message"));
    expect(messages).toContain(text);
  });

  it("com um só artigo publicado, a seção de outros artigos não aparece vazia", () => {
    const { container } = renderWith(`/blog/${post.slug}`, [post]);
    expect(container.querySelector("#outros-artigos")).toBeNull();
  });

  it("slug inexistente mostra a 404 do sistema", () => {
    renderWith("/blog/nao-existe", published);
    expect(screen.getByRole("heading", { level: 1, name: "Página não encontrada" })).toBeInTheDocument();
  });
});

describe("blog: estilo", () => {
  it("a linha de data usa --ink-2 (ink-3 só vale para texto grande)", () => {
    const css = fs.readFileSync(path.join(process.cwd(), "src/styles/page.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const block = css.slice(css.indexOf(".blog-article p"));
    expect(block).toContain(".blog-article__meta");
    expect(block).not.toMatch(/--ink-3/);
    expect(block).toMatch(/\.blog-article__meta\s*\{[^}]*color:\s*var\(--ink-2\)/);
  });
});

describe("fontes dos artigos clicáveis", () => {
  it("cada endereço da lista de fontes vira link que abre em nova aba", () => {
    for (const post of publishedPosts) {
      const { container, unmount } = renderAt(`/blog/${post.slug}`);
      const sources = post.content.find((block) => block.startsWith("Fontes:"))!;
      const urls = sources.match(/https?:\/\/[^\s)]+/g) ?? [];
      expect(urls.length, post.slug).toBeGreaterThan(0);
      const paragraph = Array.from(container.querySelectorAll("article p")).find((p) => p.textContent?.startsWith("Fontes:"))!;
      const links = Array.from(paragraph.querySelectorAll("a"));
      expect(links.map((a) => a.getAttribute("href")), post.slug).toEqual(urls);
      for (const a of links) {
        expect(a).toHaveAttribute("target", "_blank");
        expect(a).toHaveAttribute("rel", "noopener noreferrer");
      }
      // O texto do parágrafo não muda: os links envolvem os mesmos endereços.
      expect(paragraph.textContent).toBe(sources);
      unmount();
    }
  });
});
