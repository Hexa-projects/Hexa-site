import type { MediaImage } from "./homeMedia";
import { showroom, showroomFilters } from "./home";
import { navigation } from "./navigation";
import { serviceOrder, services } from "./pages/services";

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

/** Soluções e Empresa do menu que não são já um equipamento ou serviço do índice. */
const pages: Entry[] = navigation
  .filter((group) => group.label !== "Serviços")
  .flatMap((group) =>
    (group.children ?? [])
      .filter((child) => !known.has(child.href))
      .map((child) => ({
        group: "Páginas" as const,
        title: child.label,
        meta: group.label === "Empresa" ? "A Hexamedical" : group.label,
        href: child.href,
        text: `${child.label} ${group.label}`,
      })),
  );

const index = [...equipment, ...serviceEntries, ...pages].map((entry) => ({ ...entry, text: normalize(`${entry.title} ${entry.meta} ${entry.text}`) }));

/** Busca local sobre o que o site já publica: todas as palavras precisam aparecer. Nada sai do navegador. */
export function searchSite(query: string): SearchHit[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return index.filter((entry) => words.every((word) => entry.text.includes(word))).map(({ text: _text, ...hit }) => hit);
}
