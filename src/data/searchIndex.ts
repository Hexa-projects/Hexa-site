import type { MediaImage } from "./homeMedia";
import { showroom, showroomFilters } from "./home";
import { footerNav, navigation } from "./navigation";
import { serviceOrder, services } from "./pages/services";
import { vetSearchEntries, type VetBase } from "./pages/vet";

export type SearchGroup = "Equipamentos" | "Serviços" | "Páginas";

export type SearchHit = { group: SearchGroup; title: string; meta: string; href: string; image?: MediaImage };

type Entry = SearchHit & { text: string };

/** Minúsculas e sem acento: "Ressonância" e "ressonancia" são a mesma busca. */
const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

const filterLabel = new Map(showroomFilters.map((filter) => [filter.id, filter.label]));

const equipment: Entry[] = showroom.map((item) => ({
  group: "Equipamentos",
  title: item.name,
  meta: item.line,
  href: item.href,
  image: item.image,
  text: [item.name, item.line, item.spec ?? "", ...item.filters.map((id) => filterLabel.get(id) ?? "")].join(" "),
}));

const serviceEntries: Entry[] = serviceOrder.map((slug) => {
  const service = services[slug];
  return {
    group: "Serviços",
    title: service.title,
    meta: service.eyebrow,
    href: `/servicos/${slug}`,
    image: service.hero,
    text: [service.title, service.lead, ...service.scope].join(" "),
  };
});

const known = new Set([...equipment, ...serviceEntries].map((entry) => entry.href));

/** Especialidades e A Hexamedical do menu que não são já um equipamento ou serviço do índice. */
const navPages: Entry[] = navigation
  .filter((group) => group.label !== "Serviços" && !group.external)
  .flatMap((group) =>
    group.children?.length
      ? [
          ...group.children
            .filter((child) => !known.has(child.href))
            .map((child) => ({
              group: "Páginas" as const,
              title: child.label,
              meta: group.label,
              href: child.href,
              text: `${child.label} ${child.description ?? ""} ${group.label}`,
            })),
          // A página do próprio rótulo (ex.: a visão geral da ressonância), se nenhum filho já levar a ela.
          ...(known.has(group.href)
            ? []
            : [{ group: "Páginas" as const, title: group.label, meta: "Especialidades", href: group.href, text: group.label }]),
        ]
      : // Especialidades de primeiro nível sem filhos (Raio-X digital, Bombas injetoras, Densitometria).
        known.has(group.href)
        ? []
        : [{ group: "Páginas" as const, title: group.label, meta: "Especialidades", href: group.href, text: group.label }],
  );

/** Páginas que só o rodapé lista (Raio-X digital, Bombas injetoras, Densitometria, Ouvidoria...): o menu do topo tem só 4 itens. */
const footerPages: Entry[] = footerNav.flatMap((group) =>
  group.links
    .filter((link) => !link.external && !known.has(link.href))
    .map((link) => ({ group: "Páginas" as const, title: link.label, meta: group.label, href: link.href, text: link.label })),
);

/** Sem repetir o mesmo destino dentro do grupo. */
const seen = new Set<string>();
const pages = [...navPages, ...footerPages].filter((entry) => !seen.has(entry.href) && !!seen.add(entry.href));

const index = [...equipment, ...serviceEntries, ...pages].map((entry) => ({ ...entry, text: normalize(`${entry.title} ${entry.meta} ${entry.text}`) }));

/** Busca local sobre o que o site já publica: todas as palavras precisam aparecer. Nada sai do navegador. */
export function searchSite(query: string): SearchHit[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return index.filter((entry) => words.every((word) => entry.text.includes(word))).map(({ text: _text, ...hit }) => hit);
}

/** Busca do menu no site Vet: só os modelos e as páginas do Vet, com os endereços do modo do site (`base`). */
export function searchVetSite(base: VetBase, query: string): SearchHit[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return vetSearchEntries(base)
    .filter((entry) => {
      const text = normalize(`${entry.title} ${entry.meta} ${entry.text}`);
      return words.every((word) => text.includes(word));
    })
    .map(({ text: _text, ...hit }) => hit);
}
