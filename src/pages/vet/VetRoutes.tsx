import { lazy } from "react";
import { Route, Routes } from "react-router-dom";

const VetHome = lazy(() => import("./VetHome"));
const VetLinePage = lazy(() => import("./VetLinePage"));
const VetProductPage = lazy(() => import("./VetProductPage"));
const VetContato = lazy(() => import("./VetContato"));
const NotFound = lazy(() => import("../NotFound"));

/**
 * Rotas do Hexamedical Vet, relativas à raiz do site Vet: na raiz do domínio Vet, ou dentro de `/vet/*` nos demais hosts.
 * Quem monta (App.tsx) põe o SiteProvider do Vet em volta. Slug desconhecido mostra a 404 do Vet.
 */
const VetRoutes = () => (
  <Routes>
    <Route path="/" element={<VetHome />} />
    <Route path="/ressonancia-magnetica" element={<VetLinePage kind="rm" />} />
    <Route path="/ressonancia-magnetica/:slug" element={<VetProductPage kind="rm" />} />
    <Route path="/tomografia" element={<VetLinePage kind="tc" />} />
    <Route path="/tomografia/:slug" element={<VetProductPage kind="tc" />} />
    <Route path="/contato" element={<VetContato />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default VetRoutes;
