import { useEffect, useState } from "react";

/** Abaixo de 1100 px as 8 entradas não cabem numa linha: vale o header compacto com o menu de tela cheia. */
export const COMPACT_HEADER_QUERY = "(max-width: 1099px)";

const matches = () =>
  typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(COMPACT_HEADER_QUERY).matches;

/**
 * Verdadeiro quando o header deve ser o compacto (logo, Buscar, WhatsApp, Abrir menu). Lê a largura já no
 * primeiro render, como `useMobileLayout`, e acompanha o redimensionamento.
 */
export function useCompactHeader(): boolean {
  const [compact, setCompact] = useState(matches);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia(COMPACT_HEADER_QUERY);
    const onChange = (event: MediaQueryListEvent) => setCompact(event.matches);
    setCompact(media.matches);
    // Safari anterior ao 14 só tem addListener/removeListener.
    if (media.addEventListener) media.addEventListener("change", onChange);
    else media.addListener?.(onChange);
    return () => {
      if (media.removeEventListener) media.removeEventListener("change", onChange);
      else media.removeListener?.(onChange);
    };
  }, []);

  return compact;
}
