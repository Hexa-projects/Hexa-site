import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import { useLocation } from "react-router-dom";

type Tab = { id: string; label: string };

const SECTIONS = ".page-section, .mag-scene";

const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "secao";

/** Seções com h2 do container; dá id a quem não tem (slug do título, sem repetir). */
function collect(root: HTMLElement): { tabs: Tab[]; elements: HTMLElement[] } {
  const tabs: Tab[] = [];
  const elements: HTMLElement[] = [];
  const taken = new Set<string>();
  const sections = Array.from(root.querySelectorAll<HTMLElement>(SECTIONS)).filter((section) => section.querySelector("h2"));
  for (const section of sections) if (section.id) taken.add(section.id);
  for (const section of sections) {
    const label = (section.querySelector("h2")?.textContent ?? "").trim();
    if (!section.id) {
      const base = slugify(label);
      let id = base;
      for (let n = 2; taken.has(id) || document.getElementById(id); n++) id = `${base}-${n}`;
      section.id = id;
      taken.add(id);
    }
    tabs.push({ id: section.id, label });
    elements.push(section);
  }
  return { tabs, elements };
}

/**
 * Barra "Nesta página" do celular: chips fixos sob o cabeçalho, só depois que a abertura sai da tela.
 * O chip ativo segue a seção visível; o clique rola até ela (a margem de 120 px vem do CSS).
 */
const SectionTabs = ({ root }: { root: RefObject<HTMLElement> }) => {
  const { pathname } = useLocation();
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [active, setActive] = useState("");
  const [shown, setShown] = useState(typeof IntersectionObserver === "undefined");
  const nav = useRef<HTMLElement>(null);

  // A lista acompanha a rota: relê as seções a cada troca de página.
  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const found = collect(container);
    setTabs(found.tabs);
    setActive(found.tabs[0]?.id ?? "");
    if (typeof IntersectionObserver === "undefined") return;

    const visible = new Set<Element>();
    const sections = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        const current = found.elements.find((element) => visible.has(element));
        if (current) setActive(current.id);
      },
      // Faixa de leitura: abaixo do cabeçalho e da barra (120 px) até 55% da tela.
      { rootMargin: "-120px 0px -55% 0px" },
    );
    found.elements.forEach((element) => sections.observe(element));

    const hero = container.querySelector(".page-hero");
    let heroObserver: IntersectionObserver | undefined;
    if (hero) {
      heroObserver = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), { rootMargin: "-60px 0px 0px 0px" });
      heroObserver.observe(hero);
    } else {
      setShown(true);
    }
    return () => {
      sections.disconnect();
      heroObserver?.disconnect();
    };
  }, [root, pathname]);

  // O chip ativo acompanha a barra (rolagem horizontal só dentro dela).
  useEffect(() => {
    const bar = nav.current;
    const chip = bar?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!bar || !chip) return;
    bar.scrollLeft = chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2;
  }, [active]);

  if (tabs.length < 3) return null;

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    setActive(id);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <nav ref={nav} className={shown ? "section-tabs is-shown" : "section-tabs"} aria-label="Nesta página">
      {tabs.map((tab) => (
        <a key={tab.id} href={`#${tab.id}`} aria-current={tab.id === active ? "true" : undefined} onClick={(event) => go(event, tab.id)}>
          {tab.label}
        </a>
      ))}
    </nav>
  );
};

export default SectionTabs;
