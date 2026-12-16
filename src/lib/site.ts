/** Hosts do site: o principal (www) e o da linha veterinária. */
export const VET_HOST = "vet.hexamedical.com.br";
export const VET_ORIGIN = "https://vet.hexamedical.com.br";
export const MAIN_HOSTS = ["www.hexamedical.com.br", "hexamedical.com.br"];

export const isVetHost = (hostname: string): boolean => hostname === VET_HOST;

/** Para onde o botão "Linha Veterinária" leva: o domínio Vet na produção, a rota /vet em local e prévia. */
export const vetEntryHref = (hostname: string): string => (MAIN_HOSTS.includes(hostname) ? `${VET_ORIGIN}/` : "/vet");

export const currentHostname = (): string => (typeof window === "undefined" ? "" : window.location.hostname);
