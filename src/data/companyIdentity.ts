/** Dados da empresa em módulo pequeno: o rodapé (todas as páginas) os usa sem carregar os textos legais. */
/** Dados da empresa para a página de contato e o rodapé. Endereço exibido definido em 2026-12-17. */
export const COMPANY = {
  legalName: "DDZ Equipamentos e Serviços Ltda",
  cnpj: "26.777.216/0001-51",
  address: {
    street: "Av. Dr. José Fornari, 1236",
    district: "Ferrazópolis",
    city: "São Bernardo do Campo/SP",
    cep: "09790-400",
  },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/hexamedical" },
    { label: "YouTube", href: "https://www.youtube.com/@hexamedical" },
    { label: "Facebook", href: "https://www.facebook.com/hexamedical" },
  ],
};

/** Endereço em uma linha, para o rodapé. */
export const COMPANY_ADDRESS_LINE = `${COMPANY.address.street}, ${COMPANY.address.district}, ${COMPANY.address.city}, CEP ${COMPANY.address.cep}`;
