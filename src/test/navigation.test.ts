import { describe, expect, it } from "vitest";
import { mainSite } from "@/components/layout/SiteContext";
import { rmCards } from "@/data/pages/solutions";
import { publicRoutes } from "@/data/routes";

const PROD = "www.hexamedical.com.br";
const navigation = mainSite(PROD).navigation;
const footerNav = mainSite(PROD).footerNav;
/** Rotas que ainda não existem: o link pode existir antes da página. */
const LATER: string[] = [];

describe("navegação de 6 itens", () => {
  it("tem A Hexamedical, Ressonância Magnética, Unidade Móvel, HexAI, Ouvidoria e Linha Veterinária, nessa ordem", () => {
    expect(navigation.map((item) => item.label)).toEqual(["A Hexamedical", "Ressonância Magnética", "Unidade Móvel", "HexAI", "Ouvidoria", "Linha Veterinária"]);
  });

  it("nenhuma entrada tem mais de 5 filhos e a Linha Veterinária é um botão sem lista", () => {
    for (const item of navigation) expect((item.children ?? []).length, item.label).toBeLessThanOrEqual(5);
    const vet = navigation.at(-1)!;
    expect(vet).toMatchObject({ external: true, variant: "button" });
    expect(vet.children).toBeUndefined();
  });

  it("filhos, rótulos, links, descrições e miniaturas do desenho", () => {
    const company = navigation[0];
    expect(company.href).toBe("/empresa");
    expect(company.children!.map((c) => [c.label, c.href])).toEqual([
      ["Sobre nós", "/empresa"],
      ["Blog", "/blog"],
      ["Contato", "/contato"],
    ]);
    const rm = navigation[1];
    expect(rm.href).toBe("/solucoes/ressonancia-magnetica");
    expect(rm.children!.map((c) => [c.label, c.href, c.description])).toEqual([
      ["O-scan SMART", "/solucoes/o-scan-smart", "Membros superiores e inferiores"],
      ["S-scan Open", "/solucoes/s-scan-open", "Musculoesquelética e coluna"],
      ["G-scan Open", "/solucoes/g-scan", "Inclinável, com e sem carga"],
      ["Magnifico Open", "/solucoes/magnifico-open", "Corpo inteiro"],
    ]);
    expect(rm.children!.map((c) => c.image)).toEqual([
      rmCards["o-scan-smart"].image!.src,
      rmCards["s-scan-open"].image!.src,
      rmCards["g-scan"].image!.src,
      rmCards["magnifico-open"].image!.src,
    ]);
    // Unidade Móvel como aba própria entre a Ressonância e a HexAI, sem lista (pedido do Lucas em 2026-12-17).
    expect(navigation[2]).toEqual({ label: "Unidade Móvel", href: "/solucoes/unidade-movel" });
    expect(navigation.flatMap((item) => [item, ...(item.children ?? [])]).filter((item) => item.href === "/solucoes/unidade-movel")).toHaveLength(1);
    const hexai = navigation[3];
    expect(hexai.href).toBe("/solucoes/hexai");
    expect(hexai.children!.map((c) => [c.label, c.href, c.description])).toEqual([
      ["Careverse", "/solucoes/careverse", "Análise coronariana"],
      ["SwiftMR", "/solucoes/swiftmr", "Ressonância mais rápida"],
      ["JLK", "/solucoes/jlk", "Mamografia"],
      ["Radiobotics", "/solucoes/radiobotics", "Fraturas em raio-X"],
      ["VUNO", "/solucoes/vuno", "Tórax, cérebro e idade óssea"],
    ]);
  });

  it("a Ressonância não repete no submenu a página do próprio rótulo", () => {
    const rm = navigation[1];
    expect(rm.children!.map((c) => c.href)).not.toContain(rm.href);
  });

  it("a Ouvidoria aparece uma vez no topo, como entrada própria sem lista (pedido de 2026-12-16)", () => {
    const all = navigation.flatMap((item) => [item, ...(item.children ?? [])]);
    expect(all.filter((item) => item.href === "/ouvidoria")).toEqual([{ label: "Ouvidoria", href: "/ouvidoria" }]);
    expect(navigation.find((item) => item.label === "Ouvidoria")?.children).toBeUndefined();
  });

  it("todo href interno existe nas rotas públicas (menos as das próximas tarefas)", () => {
    const links = [...navigation, ...footerNav.flatMap((g) => g.links)].flatMap((item) => [item, ...(item.children ?? [])]);
    for (const item of links) {
      if (item.external || LATER.includes(item.href)) continue;
      expect(publicRoutes, item.href).toContain(item.href);
    }
  });
});

describe("rodapé", () => {
  it("tem 3 grupos", () => {
    expect(footerNav.map((g) => g.label)).toEqual(["Soluções", "Serviços", "A Hexamedical"]);
  });

  it("Soluções lista as especialidades, a Linha veterinária (externa) e todas as soluções", () => {
    const sol = footerNav[0].links;
    expect(sol.map((l) => l.label)).toEqual([
      "Ressonância magnética",
      "Raio-X digital",
      "Bombas injetoras",
      "Densitometria",
      "HexAI",
      "Careverse",
      "Linha veterinária",
      "Todas as soluções",
    ]);
    expect(sol.find((l) => l.label === "Linha veterinária")).toMatchObject({ href: "https://vet.hexamedical.com.br/", external: true });
    expect(sol.at(-1)!.href).toBe("/solucoes");
  });

  it("Serviços lista os quatro serviços e A Hexamedical tem a Ouvidoria", () => {
    expect(footerNav[1].links.map((l) => l.label)).toEqual(["Manutenção", "Contratos de manutenção", "Instalação e desinstalação", "Reparo e laboratório"]);
    expect(footerNav[2].links.map((l) => [l.label, l.href])).toEqual([
      ["Sobre nós", "/empresa"],
      ["Blog", "/blog"],
      ["Ouvidoria", "/ouvidoria"],
      ["Contato", "/contato"],
    ]);
  });
});
