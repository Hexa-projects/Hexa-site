import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import NavAnchor from "@/components/layout/NavAnchor";
import { homeBanners } from "@/data/banners";
import { isAbsoluteHref } from "@/lib/site";
import "@/styles/banners.css";

/** Intervalo da troca automática, em ms. */
const INTERVAL = 7000;
/** Arraste horizontal mínimo para trocar no toque, em px. */
const SWIPE = 40;
const COUNT = homeBanners.length;
/** Título da página (h1 oculto): os slides são todos h2, então sempre existe um único h1. */
const PAGE_TITLE = "Ressonância magnética, instalação e manutenção";

const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Carrossel de destaques da home (padrão WAI-ARIA): troca sozinho a cada 7 s, para com o mouse ou o foco dentro,
 * com a aba oculta e com movimento reduzido, e só anuncia a troca quando ela vem de uma ação do visitante.
 */
const HomeBanners = () => {
  const [index, setIndex] = useState(0);
  const [reduced] = useState(prefersReduced);
  const [userPaused, setUserPaused] = useState(reduced);
  const [inside, setInside] = useState(false);
  const [announce, setAnnounce] = useState(false);
  // Sobe a cada tentativa em aba oculta, para rearmar o relógio sem trocar o destaque.
  const [tick, setTick] = useState(0);
  const touchStart = useRef<number | null>(null);

  const running = !userPaused && !inside;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (document.hidden) {
        setTick((t) => t + 1);
        return;
      }
      setAnnounce(false);
      setIndex((i) => (i + 1) % COUNT);
    }, INTERVAL);
    return () => window.clearTimeout(timer);
  }, [running, index, tick]);

  const goTo = useCallback((next: number) => {
    setAnnounce(true);
    setIndex(((next % COUNT) + COUNT) % COUNT);
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") goTo(index + 1);
    else if (event.key === "ArrowLeft") goTo(index - 1);
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") return;
    touchStart.current = event.clientX;
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (start === null) return;
    const delta = event.clientX - start;
    if (Math.abs(delta) >= SWIPE) goTo(index + (delta < 0 ? 1 : -1));
  };

  return (
    <section
      className="banners"
      aria-roledescription="carrossel"
      aria-label="Destaques"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setInside(true)}
      onMouseLeave={() => setInside(false)}
      onFocus={() => setInside(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setInside(false);
      }}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        touchStart.current = null;
      }}
    >
      <h1 className="sr-only">{PAGE_TITLE}</h1>
      <div className="banners__slides" aria-live={announce ? "polite" : "off"}>
        {homeBanners.map((banner, i) => {
          const active = i === index;
          // Só o slide atual e o próximo carregam já; React 18 não tem `inert` nos tipos, então vai como atributo.
          const eager = active || i === (index + 1) % COUNT;
          return (
            <div
              key={banner.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${COUNT}`}
              aria-hidden={!active}
              className={active ? "banners__slide is-active" : "banners__slide"}
              {...(active ? {} : ({ inert: "" } as Record<string, string>))}
            >
              <figure className="banners__figure">
                <picture>
                  <source media="(max-width: 767px)" srcSet={banner.image?.mobile ?? `/media/home/banners/${banner.id}-m.webp`} />
                  <img
                    className="banners__img"
                    src={banner.image?.sm ?? `/media/home/banners/${banner.id}-1200.webp`}
                    srcSet={
                      banner.image
                        ? `${banner.image.sm} 1280w, ${banner.image.lg} ${banner.image.width}w`
                        : `/media/home/banners/${banner.id}-1200.webp 1200w, /media/home/banners/${banner.id}-2400.webp 2400w`
                    }
                    sizes="100vw"
                    width={banner.image?.width ?? 2400}
                    height={banner.image?.height ?? 1018}
                    alt={banner.alt}
                    // React 18 não conhece `fetchPriority`; o atributo vai em minúsculas.
                    {...(i === 0 ? ({ fetchpriority: "high" } as Record<string, string>) : {})}
                    loading={eager ? "eager" : "lazy"}
                    decoding="async"
                    draggable={false}
                  />
                </picture>
              </figure>
              <div className="banners__copy">
                <h2 className="banners__title">{banner.title}</h2>
                <p className="banners__lead">{banner.lead}</p>
                <NavAnchor className="button button--primary" item={{ href: banner.href, external: isAbsoluteHref(banner.href) }} tabIndex={active ? undefined : -1}>
                  {banner.cta}
                  <ArrowRight aria-hidden="true" />
                </NavAnchor>
              </div>
            </div>
          );
        })}
      </div>

      <div className="banners__controls">
        <div className="banners__dots">
          {homeBanners.map((banner, i) => (
            <button
              key={banner.id}
              type="button"
              className="banners__dot"
              aria-label={`Ir para o destaque ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => goTo(i)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="banners__actions">
          <button
            type="button"
            className="banners__pause"
            aria-pressed={userPaused}
            onClick={() => setUserPaused((p) => !p)}
          >
            {userPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            {userPaused ? "Retomar" : "Pausar"}
          </button>
          <button type="button" className="banners__arrow" aria-label="Anterior" onClick={() => goTo(index - 1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="banners__arrow" aria-label="Próximo" onClick={() => goTo(index + 1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeBanners;
