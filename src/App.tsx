import { Toaster } from "@/components/ui/toaster";
import RouteErrorBoundary from "@/components/RouteErrorBoundary";
import RouteScroll from "@/components/RouteScroll";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { legacyRedirects } from "@/data/routes";
import { HelmetProvider } from "react-helmet-async";
import { lazy, Suspense, useMemo } from "react";
import { SiteProvider } from "@/components/layout/SiteContext";
import { vetSite } from "@/data/pages/vet";
import { currentHostname, isVetHost } from "@/lib/site";
const Index = lazy(() => import("./pages/Index"));
const SolucoesHub = lazy(() => import("./pages/solucoes/SolucoesHub"));
const RmLinePage = lazy(() => import("./pages/solucoes/RmLinePage"));
const MagnificoPage = lazy(() => import("./pages/solucoes/MagnificoPage"));
const CareversePage = lazy(() => import("./pages/solucoes/CareversePage"));
const MobileUnitPage = lazy(() => import("./pages/solucoes/MobileUnitPage"));
const NichePage = lazy(() => import("./pages/solucoes/NichePage"));
const ProductPage = lazy(() => import("./pages/solucoes/ProductPage"));
const LinePage = lazy(() => import("./pages/solucoes/LinePage"));
const ServicosHub = lazy(() => import("./pages/servicos/ServicosHub"));
const ServicePage = lazy(() => import("./pages/servicos/ServicePage"));
const EmpresaPage = lazy(() => import("./pages/empresa/EmpresaPage"));
const ContatoPage = lazy(() => import("./pages/empresa/ContatoPage"));
const OuvidoriaPage = lazy(() => import("./pages/empresa/OuvidoriaPage"));
const LegalPage = lazy(() => import("./pages/empresa/LegalPage"));
const BlogIndex = lazy(() => import("./pages/blog/BlogIndex"));
const BlogPost = lazy(() => import("./pages/blog/BlogPost"));
const VetRoutes = lazy(() => import("./pages/vet/VetRoutes"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Redirecionamentos internos: o dev server e os links dentro do app se comportam como a produção.
const clientRedirects = legacyRedirects.filter(({ source }) => /^\/(solucoes|servicos|sobre|estrutura|conteudo|segmentos|cases|area-veterinaria(-hexamedical)?)(\/|$)/.test(source));

// Linhas montadas com o kit (LinePage + lines em src/data/pages/solutions.ts).
const lineSlugs = ["bombas-injetoras", "radiografia-digital", "densitometria", "hexai", "swiftmr", "jlk", "radiobotics", "vuno"];

/**
 * As rotas do site (exportadas para os testes montarem com MemoryRouter).
 * A chave pelo pathname remonta a página a cada endereço: rotas que dividem o componente
 * (/servicos/:slug, /solucoes/:slug, as linhas, as páginas legais, /blog/:slug) começam do zero,
 * com entradas e gatilhos de rolagem novos e o FAQ fechado. Só o pathname: /#contato não remonta a home.
 */
/** No domínio Vet, /vet/x vira /x (mesma busca e âncora). */
const StripVetPrefix = () => {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={`${pathname.replace(/^\/vet/, "") || "/"}${search}${hash}`} replace />;
};

export const AppRoutes = ({ hostname = currentHostname() }: { hostname?: string }) => {
  const location = useLocation();
  const vetOnRoot = useMemo(() => vetSite(""), []);
  const vetUnderPath = useMemo(() => vetSite("/vet"), []);

  // vet.hexamedical.com.br: só o site Vet, na raiz. O resto do app não existe nesse domínio.
  if (isVetHost(hostname)) {
    return (
      <SiteProvider value={vetOnRoot}>
        <Routes location={location} key={location.pathname}>
          {/* Links copiados da prévia (/vet/...) e URLs antigas que redirecionam para /vet: no domínio Vet, sem o prefixo. */}
          <Route path="/vet/*" element={<StripVetPrefix />} />
          <Route path="/*" element={<VetRoutes />} />
        </Routes>
      </SiteProvider>
    );
  }

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<Index />} />
      <Route path="/solucoes" element={<SolucoesHub />} />
      {/* Hexamedical Vet fora do domínio próprio (local, prévia): as mesmas páginas sob /vet. Na produção o www manda /vet/* para o domínio Vet. */}
      <Route
        path="/vet/*"
        element={
          <SiteProvider value={vetUnderPath}>
            <VetRoutes />
          </SiteProvider>
        }
      />
      {clientRedirects.map(({ source, destination }) => (
        <Route key={source} path={source} element={<Navigate to={destination} replace />} />
      ))}
      <Route path="/servicos" element={<ServicosHub />} />
      <Route path="/solucoes/ressonancia-magnetica" element={<RmLinePage />} />
      {/* Página-vitrine do Magnifico Open: a única interna com uma cena presa ao scroll. */}
      <Route path="/solucoes/magnifico-open" element={<MagnificoPage />} />
      {/* Careverse: a landing de /lp/careverse dentro do sistema, com a demonstração como conversão única. */}
      <Route path="/solucoes/careverse" element={<CareversePage />} />
      {/* Carreta da Saúde: unidade móvel de ressonância, antes do :slug de produto. */}
      <Route path="/solucoes/unidade-movel" element={<MobileUnitPage />} />
      {/* Páginas de nicho (ortopedia e clínicas de imagem), com a calculadora, antes do :slug de produto. */}
      <Route path="/solucoes/ortopedia" element={<NichePage slug="ortopedia" />} />
      <Route path="/solucoes/clinicas-de-imagem" element={<NichePage slug="clinicas-de-imagem" />} />
      {lineSlugs.map((slug) => (
        <Route key={slug} path={`/solucoes/${slug}`} element={<LinePage slug={slug} />} />
      ))}
      {/* Produtos (O-scan SMART, S-scan Open e G-scan Open); slug desconhecido mostra a 404 do sistema. */}
      <Route path="/solucoes/:slug" element={<ProductPage />} />
      {/* Serviços (manutenção, contratos, instalação, reparo); slug desconhecido mostra a 404 do sistema. */}
      <Route path="/servicos/:slug" element={<ServicePage />} />
      {/* Institucional (empresa, contato, ouvidoria e páginas legais), montado com o kit. */}
      <Route path="/empresa" element={<EmpresaPage />} />
      <Route path="/contato" element={<ContatoPage />} />
      <Route path="/ouvidoria" element={<OuvidoriaPage />} />
      <Route path="/politica-de-privacidade" element={<LegalPage kind="privacidade" />} />
      <Route path="/termos" element={<LegalPage kind="termos" />} />
      <Route path="/blog" element={<BlogIndex />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        {/* v7_startTransition: a página atual fica na tela enquanto o pacote da próxima carrega. */}
        <BrowserRouter future={{ v7_startTransition: true }}>
          <RouteScroll />
          {/* Cada rota é um pacote próprio: o GSAP e o palco só descem na home. */}
          <RouteErrorBoundary>
          <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
          <AppRoutes />
          </Suspense>
          </RouteErrorBoundary>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
