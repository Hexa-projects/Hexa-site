/** Evento que pede ao cabeçalho do celular para abrir o menu (a home e o botão "Buscar" usam o mesmo caminho). */
export const OPEN_MENU_EVENT = "hexa:open-menu";

export type OpenMenuDetail = { search: boolean };

export function openMobileMenu(options: { search?: boolean } = {}): void {
  window.dispatchEvent(new CustomEvent<OpenMenuDetail>(OPEN_MENU_EVENT, { detail: { search: Boolean(options.search) } }));
}
