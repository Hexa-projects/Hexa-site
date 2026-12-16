import { describe, expect, it } from "vitest";
import { searchSite } from "@/data/searchIndex";

const titles = (query: string) => searchSite(query).map((hit) => hit.title);

describe("busca do site", () => {
  it("ignora acentos e maiúsculas", () => {
    expect(titles("ressonancia")).toContain("Magnifico Open");
    expect(titles("VETERINÁRIA")).toContain("Vet-MR Grande Elite");
  });

  it("acha serviços pelo escopo", () => {
    expect(titles("bobina")).toContain("Reparo e laboratório");
  });

  it("acha a página geral da ressonância pelo nome da especialidade", () => {
    expect(searchSite("ressonancia")).toContainEqual(
      expect.objectContaining({ group: "Páginas", title: "Ressonância Magnética", href: "/solucoes/ressonancia-magnetica" }),
    );
  });

  it("acha páginas institucionais", () => {
    expect(searchSite("ouvidoria")).toContainEqual(expect.objectContaining({ group: "Páginas", href: "/ouvidoria" }));
  });

  it("acha as páginas que só o rodapé lista, como a Densitometria, sem repetir resultado", () => {
    expect(searchSite("densitometria")).toContainEqual(
      expect.objectContaining({ title: "Densitometria", href: "/solucoes/densitometria" }),
    );
    const hits = searchSite("densitometria");
    expect(new Set(hits.map((hit) => `${hit.group}${hit.href}`)).size).toBe(hits.length);
  });

  it("todas as palavras precisam aparecer", () => {
    expect(titles("open coluna")).toContain("S-scan Open");
    expect(titles("open xyzqw")).toEqual([]);
  });

  it("vazio ou sem resultado devolve lista vazia", () => {
    expect(searchSite("  ")).toEqual([]);
    expect(searchSite("xyzqw")).toEqual([]);
  });

  it("agrupa na ordem Equipamentos, Serviços, Páginas", () => {
    const groups = searchSite("manutencao").map((hit) => hit.group);
    const order = ["Equipamentos", "Serviços", "Páginas"];
    expect([...groups].sort((a, b) => order.indexOf(a) - order.indexOf(b))).toEqual(groups);
  });
});
