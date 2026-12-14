/** Rolagem do site: a nativa do navegador. */

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Desliza até a seção (instantâneo com movimento reduzido). O respiro do cabeçalho vem de `scroll-margin-top`. */
export function scrollToSection(element: HTMLElement) {
  element.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });
}

/** Página nova começa no topo, sem animação: não é um deslocamento dentro da mesma página. */
export function resetScroll() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}
