/** Hosts do site: o principal (www) e o da linha veterinária. */
export const VET_HOST = "vet.hexamedical.com.br";
export const VET_ORIGIN = "https://vet.hexamedical.com.br";
export const MAIN_HOSTS = ["www.hexamedical.com.br", "hexamedical.com.br"];

export const isVetHost = (hostname: string): boolean => hostname === VET_HOST;

/** Para onde o botão "Linha Veterinária" leva: o domínio Vet na produção, a rota /vet em local e prévia. */
export const vetEntryHref = (hostname: string): string => (MAIN_HOSTS.includes(hostname) ? `${VET_ORIGIN}/` : "/vet");

export const currentHostname = (): string => (typeof window === "undefined" ? "" : window.location.hostname);

/**
 * Endereço de uma página do site Vet, vista de onde o link está.
 * No domínio Vet é o próprio caminho; nos hosts do site principal, o endereço absoluto do domínio Vet;
 * em local e prévia, o caminho sob /vet. `path` começa com "/" e é relativo ao Vet ("/" é a home).
 */
export const vetHref = (path: string, hostname: string): string => {
  if (isVetHost(hostname)) return path;
  if (MAIN_HOSTS.includes(hostname)) return `${VET_ORIGIN}${path}`;
  return path === "/" ? "/vet" : `/vet${path}`;
};

/** Endereço com protocolo: sai do roteador (vira <a href>). */
export const isAbsoluteHref = (href: string): boolean => /^https?:/.test(href);
