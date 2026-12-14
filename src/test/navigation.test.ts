import { describe, expect, it } from "vitest";
import { footerNav, navigation } from "@/data/navigation";
import { publicRoutes } from "@/data/routes";

describe("navegação por especialidade", () => {
  it("tem as 8 entradas, na ordem", () => {
    expect(navigation.map((item) => item.label)).toEqual([
      "Ressonância magnética",
      "Raio-X digital",
      "Bombas injetoras",
      "Densitometria",
      "Inteligência artificial",
      "Veterinária",
      "Serviços",
      "A Hexamedical",
    ]);
  });

  it("nenhuma entrada tem mais de 5 filhos", () => {
    for (const item of navigation) expect((item.children ?? []).length, item.label).toBeLessThanOrEqual(5);
  });

  it("raio-X, injetoras e densitometria não têm lista", () => {
    for (const label of ["Raio-X digital", "Bombas injetoras", "Densitometria"]) {
      expect(navigation.find((item) => item.label === label)!.children).toBeUndefined();
    }
  });

  it("filhos com descrição onde o plano fixa", () => {
    const rm = navigation[0].children!;
    expect(rm.map((c) => [c.label, c.href, c.description])).toEqual([
      ["Linha Esaote", "/solucoes/ressonancia-magnetica", "Os quatro sistemas lado a lado"],
      ["Magnifico Open", "/solucoes/magnifico-open", "Corpo inteiro"],
      ["S-scan Open", "/solucoes/s-scan-open", "Musculoesquelética e coluna"],
      ["O-scan SMART", "/solucoes/o-scan-smart", "Membros superiores e inferiores"],
      ["G-scan Open", "/solucoes/g-scan", "Inclinável, com e sem carga"],
    ]);
    const ia = navigation.find((item) => item.label === "Inteligência artificial")!;
    expect(ia.href).toBe("/solucoes/hexai");
    expect(ia.children!.map((c) => [c.label, c.href, c.description])).toEqual([
      ["HexAI", "/solucoes/hexai", "VUNO e SwiftMR"],
      ["Careverse", "/solucoes/careverse", "Cardiovascular e neurológica"],
    ]);
    const vet = navigation.find((item) => item.label === "Veterinária")!;
    expect(vet.children!.map((c) => c.href)).toEqual([
      "/solucoes/veterinaria",
      "/solucoes/ispace-1-5t-vet",
      "/solucoes/turbotom-1s-vet",
      "/solucoes/turbotom-1s-lite-vet",
    ]);
  });

  it("todo href existe nas rotas públicas", () => {
    const links = [...navigation, ...footerNav.flatMap((g) => g.links)].flatMap((item) => [item.href, ...(item.children ?? []).map((c) => c.href)]);
    for (const href of links) expect(publicRoutes, href).toContain(href);
  });
});

describe("rodapé", () => {
  it("tem 3 grupos", () => {
    expect(footerNav.map((g) => g.label)).toEqual(["Soluções", "Serviços", "A Hexamedical"]);
  });

  it("Soluções lista as entradas 1–6 e todas as soluções", () => {
    const sol = footerNav[0].links;
    expect(sol.map((l) => l.label)).toEqual([...navigation.slice(0, 6).map((i) => i.label), "Todas as soluções"]);
    expect(sol.at(-1)!.href).toBe("/solucoes");
  });
});
