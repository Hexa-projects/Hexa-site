export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

const services: NavItem = {
  label: "Serviços",
  href: "/servicos",
  children: [
    { label: "Manutenção", href: "/servicos/manutencao" },
    { label: "Contratos de manutenção", href: "/servicos/contratos" },
    { label: "Instalação e desinstalação", href: "/servicos/instalacao" },
    { label: "Reparo e laboratório", href: "/servicos/reparo" },
  ],
};

const company: NavItem = {
  label: "A Hexamedical",
  href: "/empresa",
  children: [
    { label: "Empresa", href: "/empresa" },
    { label: "Materiais de apoio", href: "/materiais" },
    { label: "Blog", href: "/blog" },
    { label: "Ouvidoria", href: "/ouvidoria" },
    { label: "Contato", href: "/contato" },
  ],
};

export const navigation: NavItem[] = [
  {
    label: "Ressonância magnética",
    href: "/solucoes/ressonancia-magnetica",
    children: [
      { label: "Linha Esaote", href: "/solucoes/ressonancia-magnetica", description: "Os quatro sistemas lado a lado" },
      { label: "Magnifico Open", href: "/solucoes/magnifico-open", description: "Corpo inteiro" },
      { label: "S-scan Open", href: "/solucoes/s-scan-open", description: "Musculoesquelética e coluna" },
      { label: "O-scan SMART", href: "/solucoes/o-scan-smart", description: "Membros superiores e inferiores" },
      { label: "G-scan Open", href: "/solucoes/g-scan", description: "Inclinável, com e sem carga" },
    ],
  },
  { label: "Raio-X digital", href: "/solucoes/radiografia-digital" },
  { label: "Bombas injetoras", href: "/solucoes/bombas-injetoras" },
  { label: "Densitometria", href: "/solucoes/densitometria" },
  {
    label: "Inteligência artificial",
    href: "/solucoes/hexai",
    children: [
      { label: "HexAI", href: "/solucoes/hexai", description: "VUNO e SwiftMR" },
      { label: "Careverse", href: "/solucoes/careverse", description: "Cardiovascular e neurológica" },
    ],
  },
  {
    label: "Veterinária",
    href: "/solucoes/veterinaria",
    children: [
      { label: "Linha veterinária", href: "/solucoes/veterinaria" },
      { label: "i_Space 1.5T-VET", href: "/solucoes/ispace-1-5t-vet" },
      { label: "TurboTom 1S-VET", href: "/solucoes/turbotom-1s-vet" },
      { label: "TurboTom 1S LITE VET", href: "/solucoes/turbotom-1s-lite-vet" },
    ],
  },
  services,
  company,
];

const plain = ({ label, href }: NavItem): NavItem => ({ label, href });

export const footerNav: { label: string; links: NavItem[] }[] = [
  {
    label: "Soluções",
    links: [...navigation.slice(0, 6).map(plain), { label: "Todas as soluções", href: "/solucoes" }],
  },
  { label: "Serviços", links: services.children ?? [] },
  { label: "A Hexamedical", links: company.children ?? [] },
];
