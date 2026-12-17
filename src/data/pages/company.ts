import { SITE_EMAIL } from "@/data/companyIdentity";
import { companyFacts, whatsappHref } from "@/data/home";
import { OUVIDORIA_EMAIL } from "@/data/ouvidoria";
import type { PageCard } from "@/components/page/CardGrid";
import type { Channel } from "@/components/page/ChannelList";

/**
 * Conteúdo institucional: empresa, contato, ouvidoria e páginas legais.
 * Fontes, nesta ordem: nota do segundo cérebro "Público atendido Hexamedical"; texto do site atual
 * (/estrutura/, /contato/, /apoio/, /ouvidoria/ e os fatos repetidos nas páginas de serviço);
 * copy aprovada da home (src/data/home.ts e o bloco "Quem vende também instala e conserta").
 * Privacidade e termos: texto de 2026-12-11, escrito segundo a LGPD (Lei 13.709/2018) a partir do que
 * o site faz hoje. A revisão jurídica continua como pendência interna e não aparece na página pública.
 */

/**
 * Identificação do controlador nas páginas legais. Em 2026-12-17 o Lucas pediu para tirar a DDZ (não é usada para nada
 * relacionado à Hexamedical); razão social e CNPJ só voltam quando ele indicar os dados certos. Com o CNPJ vazio, o texto mostra só o nome.
 */
export const LEGAL_ENTITY_NAME = "Hexamedical";
export const LEGAL_ENTITY_CNPJ = "";

export const COMMERCIAL_EMAIL = SITE_EMAIL;
export const OPENING_HOURS = "segunda a quinta, 8h às 18h; sexta, 8h às 17h; sábado e domingo fechado";

export { COMPANY, COMPANY_ADDRESS_LINE, SITE_EMAIL } from "@/data/companyIdentity";

/** Data da última mudança de cada página legal (a política ganhou o e-mail do formulário de contato em 2026-12-17). */
export const LEGAL_NOTICE: Record<"privacidade" | "termos", string> = {
  privacidade: "Atualizada em 17 de dezembro de 2026.",
  termos: "Atualizada em 11 de dezembro de 2026.",
};

/* ---------- /empresa ---------- */

export const companyPage = {
  docTitle: "A Hexamedical",
  description:
    "A Hexamedical trabalha com a linha de ressonância aberta Esaote, instala e faz a manutenção dos equipamentos, com laboratório próprio e unidades em cinco capitais.",
  title: "A Hexamedical",
  // Copy da home (CompanyFacts), sem afirmar representação.
  lead: "A Hexamedical trabalha com a linha de ressonância aberta Esaote e vende também tomografia veterinária, radiografia digital, bombas injetoras e software. Atendemos clínicas, hospitais, universidades e centros veterinários.",
  eyebrow: "Diagnóstico por imagem · todo o território nacional",
  whatsappText: "Olá! Quero conhecer melhor a Hexamedical.",
  aboutIntro:
    "Depois da instalação, o contato continua o mesmo. Nossa equipe de campo faz a manutenção em todo o país, e o laboratório próprio tenta recuperar a peça com defeito antes de propor uma troca.",
  facts: companyFacts,
  structureIntro: "O centro técnico da Hexamedical reúne salas de teste, laboratórios, treinamento e showroom.",
  /** Fotos reais da landing page da Hexamedical (pedido do Lucas em 2026-12-17); origem em public/media/empresa/SOURCES.md. */
  structureMedia: {
    src: "/media/empresa/tecnico-magnifico.webp",
    width: 1280,
    height: 960,
    alt: "Técnico ajustando a ressonância aberta Esaote Magnifico Open",
  },
  heroMedia: {
    src: "/media/empresa/equipe-estande.webp",
    width: 1280,
    height: 960,
    alt: "Equipe da Hexamedical no estande da empresa, com a marca Careverse e uma ressonância aberta Esaote ao fundo",
  },

  // Site atual, /estrutura/.
  structure: [
    "3 salas de teste para tomografia, raio-X e mamografia",
    "Laboratório de eletrônica",
    "Laboratório de criogenia",
    "Salas de treinamento para a equipe interna e para terceiros",
    "Showroom com gaiola para ressonância magnética",
    "Reparos de módulos, fontes, bobinas e placas",
  ],
  coverageIntro: "Unidades em cinco capitais e atendimento em todo o território nacional.",
  units: ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Goiânia", "Florianópolis"],
  // Nota "Público atendido Hexamedical".
  audienceIntro: "Operações que precisam estruturar, expandir ou manter o diagnóstico por imagem.",
  audience: [
    "Clínicas de imagem e de radiologia",
    "Hospitais humanos e veterinários",
    "Centros de diagnóstico",
    "Universidades e institutos de pesquisa",
    "Clínicas ortopédicas",
  ],
  next: [
    { title: "Soluções", body: "Ressonância magnética Esaote, linha veterinária, radiografia digital, bombas injetoras e software.", href: "/solucoes" },
    { title: "Serviços", body: "Manutenção, contratos, instalação e reparo de peças no laboratório próprio.", href: "/servicos" },
    { title: "Blog", body: "Artigos sobre ressonância magnética, manutenção e diagnóstico por imagem.", href: "/blog" },
  ] satisfies PageCard[],
};

/* ---------- /contato ---------- */

export const contactPage = {
  docTitle: "Contato",
  description: `Fale com a Hexamedical pelo formulário, pelo WhatsApp (só mensagens) ou pelo e-mail ${COMMERCIAL_EMAIL}. Veja também o endereço e o horário de atendimento, de segunda a sexta.`,
  title: "Contato",
  lead: "Escreva pelo formulário, por mensagem no WhatsApp ou por e-mail, de segunda a sexta. Aqui estão também o endereço e os dados da empresa.",
  formTitle: "Envie sua mensagem",
  formIntro: "Responda em poucos campos. A mensagem chega à equipe por e-mail e a conversa segue no WhatsApp.",
  companyTitle: "A Hexamedical",
  triageTitle: "Escolha o assunto",
  channelsTitle: "WhatsApp, e-mail e horário",
  channelsIntro: "O atendimento é por mensagem: WhatsApp ou e-mail.",
  channels: [
    // Sem telefone para ligar desde 2026-12-16: o atendimento é só por mensagem.
    { label: "WhatsApp", value: "Somente mensagens", action: { label: "Abrir conversa", href: whatsappHref("Olá! Vim pelo site da Hexamedical.") } },
    { label: "E-mail", value: COMMERCIAL_EMAIL, action: { label: "Escrever e-mail", href: `mailto:${COMMERCIAL_EMAIL}` } },
    { label: "Horário de atendimento", value: OPENING_HOURS },
  ] satisfies Channel[],
  ouvidoriaTitle: "Ouvidoria",
  ouvidoriaCard: {
    title: "Registrar uma manifestação",
    body: "Reclamações, denúncias, sugestões, elogios ou solicitações, com protocolo por e-mail. Canal confidencial para clientes, colaboradores, fornecedores e demais públicos.",
    href: "/ouvidoria",
  } satisfies PageCard,
};

/* ---------- /ouvidoria ---------- */

export const ouvidoriaPage = {
  docTitle: "Ouvidoria",
  description:
    "Canal confidencial para clientes, colaboradores, fornecedores e demais públicos registrarem reclamações, denúncias, sugestões, elogios ou solicitações relacionadas à Hexamedical.",
  title: "Ouvidoria",
  lead: "Um espaço confidencial para clientes, colaboradores, fornecedores e demais públicos enviarem reclamações, denúncias, sugestões, elogios ou solicitações relacionadas à Hexamedical.",
  eyebrow: OUVIDORIA_EMAIL,
  howTitle: "Como o registro é tratado",
  how: [
    { title: "Escuta protegida", body: "O relato é tratado conforme o nível de identificação que você escolher." },
    { title: "Protocolo por e-mail", body: "Você recebe a confirmação com o número do protocolo." },
    { title: "Retorno direto", body: "A equipe analisa e responde pelo e-mail informado." },
  ] satisfies PageCard[],
  formTitle: "Registrar manifestação",
  formIntro: "Você receberá a confirmação e o protocolo por e-mail.",
  emailNote: `Se preferir, escreva para ${OUVIDORIA_EMAIL}.`,
};

/* ---------- Páginas legais ---------- */

export type LegalKind = "privacidade" | "termos";

export type LegalSection = { title: string; paragraphs: string[]; list?: string[] };

export type LegalContent = {
  docTitle: string;
  description: string;
  title: string;
  lead: string;
  sections: LegalSection[];
};

/** Nome do controlador, com o CNPJ só quando ele estiver preenchido. */
const controllerName = LEGAL_ENTITY_CNPJ ? `${LEGAL_ENTITY_NAME}, CNPJ ${LEGAL_ENTITY_CNPJ}` : LEGAL_ENTITY_NAME;

const SITE_URL = "https://www.hexamedical.com.br";
/** Página oficial do Careverse, com o formulário, desde 2026-12-16 (o endereço antigo /lp/careverse/ redireciona para ela). */
const CAREVERSE_SITE_URL = `${SITE_URL}/solucoes/careverse`;

const contactSection: LegalSection = {
  title: "Contato",
  paragraphs: [
    `Dúvidas sobre este texto ou sobre dados pessoais: escreva para a Ouvidoria, em ${OUVIDORIA_EMAIL}, ou para ${COMMERCIAL_EMAIL}.`,
    `Encarregado pelo tratamento de dados: contato pelo e-mail da Ouvidoria, ${OUVIDORIA_EMAIL}.`,
  ],
};

export const legalPages: Record<LegalKind, LegalContent> = {
  privacidade: {
    docTitle: "Política de Privacidade",
    description:
      "Como a Hexamedical trata dados pessoais no site e na página do Careverse: o que coleta, para quê, com quem compartilha, por quanto tempo guarda e como você exerce seus direitos pela LGPD.",
    title: "Política de Privacidade",
    lead: "Como a Hexamedical trata dados pessoais neste site, em linguagem direta, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).",
    sections: [
      {
        title: "Resumo",
        paragraphs: [
          `Esta política vale para o site ${SITE_URL}, incluindo a página do Careverse em ${CAREVERSE_SITE_URL}. Em poucas linhas:`,
        ],
        list: [
          "O site não usa cookies de análise, cookies de publicidade nem rastreadores.",
          "Além dos registros técnicos de acesso da hospedagem, só coletamos dados em três formulários: o de contato, o da Ouvidoria e o do Careverse.",
          "Os dados dos formulários vão para o sistema interno da Hexamedical e não são vendidos.",
          "Não envie dados de pacientes, exames ou informações clínicas pelos formulários.",
          "Você pode pedir acesso, correção, exclusão e outros direitos pela Ouvidoria.",
        ],
      },
      {
        title: "Quem trata seus dados",
        paragraphs: [
          `O controlador dos dados é ${controllerName}, empresa brasileira de equipamentos de diagnóstico por imagem. É quem decide como os dados deste site são tratados.`,
          `Encarregado pelo tratamento de dados: contato pelo e-mail da Ouvidoria, ${OUVIDORIA_EMAIL}.`,
        ],
      },
      {
        title: "Cookies e registros de acesso",
        paragraphs: [
          "O site não usa cookies de análise nem de publicidade. Também não usa Google Analytics, Meta Pixel ou outros rastreadores de navegação. Por isso não há banner de cookies; se isso mudar, esta política será atualizada antes.",
          "O site é hospedado na Vercel. Como em qualquer site, o provedor registra dados técnicos de cada acesso, como o endereço IP, a data e a hora.",
          "Esses registros servem para a segurança e a operação do site e para cumprir o Marco Civil da Internet (Lei 12.965/2014). Base legal: cumprimento de obrigação legal e legítimo interesse (art. 7º, II e IX, da LGPD).",
        ],
      },
      {
        title: "Formulário de contato",
        paragraphs: [
          "A página de contato tem um formulário aberto e os botões \"Falar com a equipe\" abrem o mesmo formulário numa janela. Os dados vão para o sistema interno de relacionamento com clientes da Hexamedical (HexaOS) e servem para a equipe comercial ou técnica responder ao seu pedido, inclusive pelo WhatsApp.",
          "Uma cópia do que você enviar vai por e-mail à equipe da Hexamedical, pela conta Microsoft 365 da empresa, para que ninguém perca o seu contato.",
          "Depois do envio, o WhatsApp abre com um resumo do que você preencheu. Esse resumo só chega à Hexamedical se você enviar a mensagem por lá.",
          "Base legal: o seu consentimento, pedido no próprio formulário (art. 7º, I). Você pode revogar a qualquer momento, pela Ouvidoria ou por e-mail. Não escreva dados de pacientes na mensagem. O formulário coleta:",
        ],
        list: [
          "Nome, WhatsApp, e-mail e empresa ou instituição",
          "Assunto e mensagem, se você escrever",
          "O registro do seu consentimento, com a data e a hora do aceite",
          "A página de origem e os parâmetros de campanha do link que você usou (UTM)",
        ],
      },
      {
        title: "Formulário da Ouvidoria",
        paragraphs: [
          "O formulário em /ouvidoria serve para registrar e apurar a manifestação, enviar a confirmação com o protocolo por e-mail e responder pelo e-mail informado. Os dados vão para o sistema interno da Hexamedical (HexaOS).",
          "Em relatos confidenciais, os dados de identificação ficam acessíveis somente à equipe autorizada da Ouvidoria. Eles são usados para apuração e retorno.",
          "Base legal: o consentimento que você dá ao enviar (art. 7º, I). Depois do registro, podemos manter o necessário para cumprir obrigação legal ou defender direitos em processo (art. 7º, II e VI). A pergunta de verificação se apoia no legítimo interesse de evitar envios automáticos (art. 7º, IX).",
          "Descreva só o necessário. Evite incluir dados de saúde ou dados de outras pessoas que não sejam essenciais para entender o caso. O formulário coleta:",
        ],
        list: [
          "Forma de identificação escolhida (confidencial ou identificada)",
          "Nome, telefone e empresa, se você informar",
          "E-mail, para o protocolo e o retorno",
          "Público (cliente, colaborador, fornecedor, parceiro ou outro) e tipo de manifestação",
          "Unidade ou setor, data aproximada, assunto, descrição e pessoas ou áreas envolvidas",
          "Anexos, se você enviar",
          "A resposta à pergunta de verificação, que confirma que o envio foi feito por uma pessoa",
        ],
      },
      {
        title: "Formulário do Careverse",
        paragraphs: [
          `A página ${CAREVERSE_SITE_URL} tem um formulário para quem quer conhecer o Careverse. Os dados vão para o sistema interno de relacionamento com clientes da Hexamedical (HexaOS) e servem para a equipe comercial entrar em contato sobre o Careverse.`,
          "Base legal do contato comercial: o seu consentimento, pedido no próprio formulário (art. 7º, I). Você pode revogar a qualquer momento, pela Ouvidoria ou por e-mail.",
          "Para limitar envios abusivos, guardamos um código derivado do endereço IP (hash), e não o IP. Base legal: legítimo interesse na segurança do formulário (art. 7º, IX).",
          "Os parâmetros de campanha mostram de qual anúncio ou link você veio. Eles são lidos do endereço da página; o site não instala pixels nem rastreadores de anúncio. O formulário coleta:",
        ],
        list: [
          "Nome, instituição e atuação",
          "Interesse",
          "WhatsApp ou telefone",
          "E-mail e mensagem, se você informar",
          "O registro do seu consentimento, com a data e a hora do aceite",
          "A página de origem, o idioma e os parâmetros de campanha do link que você usou (UTM, gclid e fbclid)",
          "Dados técnicos do navegador (user agent) e o código derivado do IP (hash), para segurança",
        ],
      },
      {
        title: "WhatsApp e e-mail",
        paragraphs: [
          "Os atalhos de WhatsApp do topo, do botão flutuante e dos canais de contato abrem o aplicativo ou o site do WhatsApp com uma mensagem pronta. Nada chega à Hexamedical até você enviar a mensagem por lá, e a conversa segue as regras desse serviço externo.",
          "O e-mail aparece como texto. O atalho de escrever abre o aplicativo de e-mail do seu aparelho.",
        ],
      },
      {
        title: "Com quem compartilhamos",
        paragraphs: [
          "Não vendemos nem alugamos dados pessoais. Eles são tratados por fornecedores que trabalham para a Hexamedical, só para as finalidades desta política.",
          "Alguns desses fornecedores podem armazenar ou processar dados fora do Brasil. Nesses casos, a transferência internacional segue o art. 33 da LGPD, com garantias contratuais de proteção compatíveis com a lei brasileira.",
          "Quem pode receber dados:",
        ],
        list: [
          "Vercel: hospedagem do site e registros técnicos de acesso",
          "Supabase: hospedagem do HexaOS, onde ficam as manifestações da Ouvidoria e os contatos do formulário de contato e do Careverse",
          "Microsoft (Microsoft 365): envio de e-mails do formulário de contato e da Ouvidoria",
          "Serviço de e-mail usado para enviar o protocolo e as respostas",
          "Autoridades públicas, quando a lei ou uma ordem judicial exigir",
        ],
      },
      {
        title: "Por quanto tempo guardamos",
        paragraphs: ["Guardamos cada tipo de dado só pelo tempo necessário para a finalidade. Quando ela termina, ou quando você pede, os dados são eliminados ou anonimizados, salvo obrigação legal de guarda."],
        list: [
          "Registros técnicos de acesso: pelo prazo do provedor de hospedagem e pelo prazo exigido pelo Marco Civil da Internet (art. 15), quando aplicável.",
          "Manifestações da Ouvidoria: pelo tempo necessário para apurar e responder e, depois, pelo prazo exigido por obrigações legais ou para defesa em processos.",
          "Contatos do formulário de contato: enquanto houver relação comercial ou interesse no contato, até você revogar o consentimento ou pedir a exclusão.",
          "Contatos do Careverse: enquanto houver relação comercial ou interesse no contato, até você revogar o consentimento ou pedir a exclusão.",
          "Código derivado do IP (hash) e dados do navegador: guardados junto com o registro do contato, pelo mesmo prazo, para a segurança do formulário.",
        ],
      },
      {
        title: "Segurança",
        paragraphs: [
          "O site usa conexão criptografada (HTTPS). Os dados dos formulários ficam no sistema interno, com acesso restrito à equipe autorizada.",
          "Se houver um incidente de segurança que possa causar risco ou dano relevante, a Hexamedical comunica os titulares afetados e a Autoridade Nacional de Proteção de Dados (ANPD), como prevê o art. 48 da LGPD.",
        ],
      },
      {
        title: "Seus direitos",
        paragraphs: [
          `Faça o pedido pela Ouvidoria, em /ouvidoria (tipo "Solicitação"), ou por e-mail, em ${OUVIDORIA_EMAIL}. Podemos pedir uma confirmação de identidade antes de atender.`,
          "Respondemos em até 15 dias. Se não ficar satisfeito com a resposta, você pode recorrer à ANPD, em gov.br/anpd.",
          "Pelo art. 18 da LGPD, você pode pedir a qualquer momento:",
        ],
        list: [
          "Confirmação de que tratamos seus dados e acesso a eles",
          "Correção de dados incompletos, inexatos ou desatualizados",
          "Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei",
          "Portabilidade dos dados a outro fornecedor",
          "Eliminação dos dados tratados com base no consentimento",
          "Informação sobre com quem compartilhamos seus dados",
          "Informação sobre a possibilidade de não consentir e o que acontece se você não consentir",
          "Revogação do consentimento",
        ],
      },
      {
        title: "Mudanças nesta política",
        paragraphs: [
          "Esta política pode mudar quando o site mudar. A data no topo da página mostra a versão em vigor. Mudanças importantes, como uma nova finalidade ou um novo fornecedor, serão destacadas aqui.",
        ],
      },
      contactSection,
    ],
  },
  termos: {
    docTitle: "Termos de Uso",
    description:
      "Termos de uso do site da Hexamedical: natureza informativa, informações técnicas e regulatórias, marcas, uso adequado dos formulários, responsabilidade, lei aplicável e contato.",
    title: "Termos de Uso",
    lead: "As regras de uso deste site, em linguagem direta. Ao usar o site, você concorda com estes termos.",
    sections: [
      {
        title: "Sobre estes termos",
        paragraphs: [
          `Estes termos valem para o site ${SITE_URL}, mantido por ${controllerName}, incluindo a página do Careverse em ${CAREVERSE_SITE_URL}.`,
          "O tratamento de dados pessoais está descrito na Política de Privacidade, que faz parte destes termos.",
        ],
      },
      {
        title: "O que este site oferece",
        paragraphs: [
          "Informação sobre os equipamentos e os serviços da Hexamedical (venda, instalação, manutenção e laboratório de reparo) e canais para falar com a equipe.",
          "O site é informativo. Ele não vende nem fecha negócio. Preço, prazo e condições comerciais são definidos em proposta comercial, com a equipe da Hexamedical.",
        ],
      },
      {
        title: "Informações técnicas e regulatórias",
        paragraphs: [
          "Os dados técnicos dos equipamentos seguem os materiais dos fabricantes, indicados na própria página. Eles podem mudar conforme o modelo e a configuração, e a equipe técnica confirma cada caso.",
          "Equipamentos e softwares são comercializados e usados conforme o registro na Anvisa e as instruções de uso do fabricante. Indicações, recursos e configurações dependem desse registro.",
          "O conteúdo do site não substitui avaliação médica nem orientação profissional. Decisões clínicas cabem aos profissionais de saúde responsáveis.",
        ],
      },
      {
        title: "Propriedade intelectual e marcas",
        paragraphs: [
          "Textos, imagens, vídeos e a marca Hexamedical pertencem à Hexamedical ou são usados com autorização. Não copie nem reutilize esse conteúdo sem autorização por escrito.",
          "Esaote, Careverse e as demais marcas e nomes de produtos de terceiros citados no site pertencem aos respectivos titulares. A menção serve só para identificar os produtos.",
        ],
      },
      {
        title: "Uso adequado",
        paragraphs: ["Ao usar o site, você se compromete a não:"],
        list: [
          "Enviar dados de pacientes, exames ou informações clínicas pelos formulários",
          "Fazer envios automáticos, repetidos ou falsos, ou tentar burlar a pergunta de verificação",
          "Enviar dados de outras pessoas sem ter o direito de fazer isso",
          "Enviar conteúdo ilegal, ofensivo ou arquivos com código malicioso",
          "Tentar acessar áreas restritas, sobrecarregar ou prejudicar o funcionamento do site",
        ],
      },
      {
        title: "Links externos",
        paragraphs: [
          "Alguns links levam a serviços de terceiros, como o WhatsApp e os sites dos fabricantes. Esses serviços seguem os próprios termos e políticas, e a Hexamedical não responde pelo conteúdo deles.",
        ],
      },
      {
        title: "Responsabilidade",
        paragraphs: [
          "A Hexamedical busca manter o site correto e disponível, mas ele pode ter falhas, interrupções ou informação desatualizada.",
          "Antes de decidir uma compra, confirme as informações com a equipe. Na medida permitida pela lei, a Hexamedical não responde por decisões tomadas só com base no site nem por danos causados por serviços de terceiros. Nada aqui limita direitos garantidos por lei, inclusive pelo Código de Defesa do Consumidor, quando ele se aplica.",
        ],
      },
      {
        title: "Mudanças nestes termos",
        paragraphs: [
          "Estes termos podem mudar quando o site mudar. A data no topo da página mostra a versão em vigor, e o uso do site depois da mudança vale como concordância com a nova versão.",
        ],
      },
      {
        title: "Lei aplicável e foro",
        paragraphs: [
          "Estes termos seguem a lei brasileira. Fica eleito o foro da comarca da sede da Hexamedical, exceto quando a lei garantir outro foro, como nas relações de consumo.",
        ],
      },
      contactSection,
    ],
  },
};
