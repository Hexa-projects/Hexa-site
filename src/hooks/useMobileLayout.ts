import { useEffect, useState } from "react";

/** O celular do desenho A + C: abaixo de 768 px. Tablet e computador ficam no layout de sempre. */
export const MOBILE_QUERY = "(max-width: 767px)";

const matches = () => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(MOBILE_QUERY).matches;

/**
 * Verdadeiro no celular. Lê a largura já no primeiro render (o site é só cliente), então a página
 * não desenha o layout de computador para depois trocar; acompanha a rotação e o redimensionamento.
 */
export function useMobileLayout(): boolean {
  const [mobile, setMobile] = useState(matches);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia(MOBILE_QUERY);
    const onChange = (event: MediaQueryListEvent) => setMobile(event.matches);
    setMobile(media.matches);
    // Safari anterior ao 14 só tem addListener/removeListener.
    if (media.addEventListener) media.addEventListener("change", onChange);
    else media.addListener?.(onChange);
    return () => {
      if (media.removeEventListener) media.removeEventListener("change", onChange);
      else media.removeListener?.(onChange);
    };
  }, []);

  return mobile;
}
