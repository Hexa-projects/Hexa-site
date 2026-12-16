import { publishedPosts } from "@/data/blog";

/** Endereço de produção usado no sitemap e no link canônico de cada página. */
export const SITE_URL = "https://www.hexamedical.com.br";

/** Link canônico da rota: sem barra final, exceto a home. */
export const canonicalUrl = (pathname: string, origin: string = SITE_URL) => `${origin}${pathname === "/" ? "/" : pathname.replace(/\/+$/, "")}`;

export interface LegacyRedirect {
  source: string;
  destination: string;
}

/**
 * URLs antigas do site em produção e slugs internos antigos do repositório.
 * Fontes sem barra final: o vercel.json repete cada uma com e sem barra.
 * Fonte única: esta lista. O bloco "redirects" do vercel.json é escrito à mão a partir dela, na mesma ordem:
 * para cada item, uma entrada com `source`, outra com `${source}/`, ambas com o mesmo destino e `permanent: true`.
 * src/test/routes-redirects.test.ts falha se o vercel.json sair de sincronia (entrada faltando, destino diferente ou sobra).
 * Os pares que só mudariam a barra final (/servicos/, /contato/, /ouvidoria/, /blog/) ficam de fora:
 * a Vercel ignora a barra final ao casar, então um redirect para o mesmo caminho viraria laço.
 */
/**
 * Landings que continuam no projeto próprio da Vercel e são servidas aqui por encaminhamento (rewrite),
 * como no site atual. /lp/careverse/ tem o formulário que cria o card no Funil Hexa IA BR do HexaOS;
 * /lp/careverse/en/ redireciona para hexaimaging.com/careverse/ dentro da própria landing.
 * O vercel.json repete cada uma em "rewrites", antes do fallback do app (teste em routes-redirects.test.ts).
 */
export const externalLandings: { path: string; origin: string }[] = [
  { path: "/lp/careverse", origin: "https://careverse-landing-origin.vercel.app" },
];

export const legacyRedirects: LegacyRedirect[] = [
  { source: "/produtos", destination: "/solucoes" },
  { source: "/rm-esaote-magnifico-open", destination: "/solucoes/magnifico-open" },
  { source: "/rm-esaote-s-scan", destination: "/solucoes/s-scan-open" },
  { source: "/rm-esaote-o-scan", destination: "/solucoes/o-scan-smart" },
  { source: "/rm-esaote-g-scan", destination: "/solucoes/g-scan" },
  { source: "/bombas-injetoras", destination: "/solucoes/bombas-injetoras" },
  { source: "/mindray", destination: "/solucoes/radiografia-digital" },
  { source: "/hexai", destination: "/solucoes/hexai" },
  { source: "/area-veterinaria", destination: "/solucoes/veterinaria" },
  { source: "/area-veterinaria-hexamedical", destination: "/solucoes/veterinaria" },
  { source: "/manutencao-de-equipamentos", destination: "/servicos/manutencao" },
  { source: "/contratos-de-manutencao", destination: "/servicos/contratos" },
  { source: "/desinstalacao-e-instalacao-de-equipamentos", destination: "/servicos/instalacao" },
  { source: "/reparo-de-pecas-e-perifericos", destination: "/servicos/reparo" },
  // Materiais de apoio saiu do site em 2026-12-16 (pedido do Lucas): os pedidos de material vão para o contato.
  { source: "/apoio", destination: "/contato" },
  { source: "/materiais", destination: "/contato" },
  { source: "/sobre", destination: "/empresa" },
  { source: "/estrutura", destination: "/empresa" },
  { source: "/conteudo", destination: "/blog" },
  { source: "/segmentos", destination: "/solucoes" },
  { source: "/segmentos/:slug", destination: "/solucoes" },
  { source: "/cases", destination: "/solucoes" },
  // Slugs internos antigos
  { source: "/solucoes/rm-s-scan", destination: "/solucoes/s-scan-open" },
  { source: "/solucoes/rm-o-scan", destination: "/solucoes/o-scan-smart" },
  { source: "/solucoes/rm-g-scan", destination: "/solucoes/g-scan" },
  { source: "/solucoes/rm-magnifico-open", destination: "/solucoes/magnifico-open" },
  { source: "/solucoes/mindray", destination: "/solucoes/radiografia-digital" },
  { source: "/solucoes/veterinario", destination: "/solucoes/veterinaria" },
  // Vet-MR Grande: sem dados de fonte para uma página própria; a família veterinária fica em /solucoes/veterinaria.
  { source: "/solucoes/vet-mr-grande", destination: "/solucoes/veterinaria" },
];

/** Rotas públicas (sem barra final). O public/sitemap.xml lista exatamente estas rotas (src/test/seo.test.ts confere). */
export const publicRoutes: string[] = [
  "/",
  "/solucoes",
  "/solucoes/ressonancia-magnetica",
  "/solucoes/magnifico-open",
  "/solucoes/s-scan-open",
  "/solucoes/o-scan-smart",
  "/solucoes/g-scan",
  "/solucoes/bombas-injetoras",
  "/solucoes/radiografia-digital",
  "/solucoes/densitometria",
  "/solucoes/hexai",
  "/solucoes/swiftmr",
  "/solucoes/jlk",
  "/solucoes/radiobotics",
  "/solucoes/careverse",
  "/solucoes/veterinaria",
  "/solucoes/ispace-1-5t-vet",
  "/solucoes/turbotom-1s-vet",
  "/solucoes/turbotom-1s-lite-vet",
  "/servicos",
  "/servicos/manutencao",
  "/servicos/contratos",
  "/servicos/instalacao",
  "/servicos/reparo",
  "/empresa",
  "/contato",
  "/ouvidoria",
  "/blog",
  ...publishedPosts.map((post) => `/blog/${post.slug}`),
  "/politica-de-privacidade",
  "/termos",
];
