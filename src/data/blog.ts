export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  /** Blocos do artigo, em ordem: parágrafo comum ou intertítulo, quando o texto começa com "## " (vira h2). */
  content: string[];
  /** Rascunho: fora do índice, da página do post (404), das rotas públicas e do sitemap. */
  draft?: boolean;
}

/*
 * Os três artigos foram reescritos e publicados em 2026-12-11, seguindo a regra "fatos só de fonte":
 * cada afirmação vem de fonte confiável (páginas oficiais da Esaote, FDA, RadiologyInfo do ACR e da RSNA,
 * artigos indexados no PubMed), e números de equipamento vêm só das páginas de produto da Esaote.
 * O último parágrafo de cada artigo lista as fontes, com o endereço de cada uma (conferidos em 2026-12-11).
 * Para um novo artigo: mesmo padrão, endereço no public/sitemap.xml e `draft: true` enquanto não for revisado.
 */

export const blogPosts: BlogPost[] = [
  {
    slug: "avancos-ressonancia-coluna",
    title: "Ressonância da coluna com carga: o que muda quando o paciente é examinado em pé",
    excerpt:
      "Sistemas inclináveis permitem examinar a coluna deitado e com o peso do corpo. Veja o que os estudos mostram, quando isso pode agregar e quais são os limites.",
    date: "2026-12-11",
    category: "Tecnologia",
    image: "/assets/hexa/Ressonancia-Magnetica-com-Suporte-de-Peso-1024x576.png",
    imageWidth: 1024,
    imageHeight: 576,
    content: [
      "A ressonância magnética da coluna costuma ser feita com o paciente deitado de costas. É a posição mais estável e a mais usada. Só que muitos pacientes com dor lombar sentem os sintomas em pé, sentados ou caminhando, quando a coluna sustenta o peso do corpo.",
      "Para registrar a anatomia nessas condições, existem sistemas que fazem o exame também com carga. Neles, o conjunto de mesa e ímã inclina, e a mesma região pode ser examinada deitada e em pé. Este artigo resume o que a literatura diz sobre essa abordagem, onde ela pode ajudar e o que ainda não está comprovado.",
      "## O que é a ressonância com carga",
      "Na ressonância com carga (em inglês, weight-bearing ou upright MRI), as imagens são adquiridas com o paciente em pé ou em posição próxima disso. A ideia é examinar a coluna como ela está quando a dor costuma aparecer, e comparar com o exame deitado.",
      "O G-scan Open, da Esaote, é um exemplo. O fabricante o descreve como um sistema aberto de ressonância com carga, desenhado para coluna e articulações, com 12 bobinas dedicadas e duas sequências próprias para combinar o exame com carga com imagens dinâmicas. Dois dos estudos citados abaixo usaram o G-scan, sistema inclinável da mesma linha.",
      "## O que os estudos mostram",
      "Uma revisão sistemática publicada em 2025 na revista The Spine Journal reuniu 19 estudos que examinaram as mesmas pessoas deitadas e em pé, com mais de 5 mil participantes com dor lombar. Para a maioria das medidas, a diferença entre as duas posições foi na direção esperada pelo efeito da carga. Os autores concluem que existe uma diferença sistemática entre as posições.",
      "Um estudo retrospectivo italiano acompanhou, ao longo de dez anos, 4.305 pacientes com dor lombar examinados deitados e em pé no G-scan. O exame em pé mostrou alterações em relação ao deitado em 66,6% dos casos. Os autores relatam utilidade na avaliação de instabilidade lombar, de protrusões e hérnias de disco, de espondilolistese e de estenose do canal.",
      "Outro estudo, com 57 pacientes, mediu nas duas posições parâmetros como o ângulo de lordose, a altura do disco e o diâmetro do saco dural, e encontrou diferenças estatisticamente significativas. Na análise visual, 70% dos pacientes tiveram aumento de protrusões discais ou de espondilolistese na posição em pé.",
      "## Quando pode agregar",
      "Os autores desse último estudo destacam dois cenários: dor lombar com ressonância deitada sem alterações que a expliquem, e dor que só aparece em pé. Nesses casos, o exame com carga pode mostrar achados que não aparecem na posição deitada.",
      "Os estudos também citam a avaliação de instabilidade segmentar, de espondilolistese e de estenose do canal, condições que podem mudar com a postura. Mesmo assim, quem define se o exame com carga é indicado é o médico assistente, com o radiologista, e o protocolo é escolhido caso a caso.",
      "## Limites e cuidados",
      "A própria revisão de 2025 é cautelosa. O exame em pé pode ter correlação maior com a dor, mas, segundo os autores, a evidência final para isso ainda falta. Eles afirmam que o significado clínico da ressonância em pé ainda não está claro e que faltam estudos sobre o impacto desses achados na decisão clínica e no resultado para o paciente.",
      "Há também limites práticos. Ficar imóvel em pé durante a aquisição pode ser difícil para quem está com dor aguda. No estudo com 57 pacientes, cada sequência levou pelo menos quatro minutos, e quatro pacientes com sintomas agudos ficaram fora da análise por artefatos de movimento no exame em pé. Os autores relatam ainda dificuldade, em alguns casos, para avaliar as regiões mais laterais da coluna, como forames e recessos laterais.",
      "Por isso, o exame com carga não substitui a ressonância convencional. Ele complementa a avaliação em casos selecionados.",
      "## O que considerar na clínica",
      "Para serviços de coluna e ortopedia, um sistema inclinável pode ampliar o tipo de pergunta clínica que a equipe pode investigar. Na decisão entram o perfil dos pacientes, os pedidos médicos que a clínica recebe e a estrutura disponível. A Esaote informa, para o G-scan Open, espaço mínimo de instalação de 23 m² e consumo abaixo de 3 kW.",
      "A Hexamedical trabalha com a linha de ressonância aberta da Esaote, incluindo o G-scan Open, e cuida do projeto da sala, da instalação e da manutenção. Os modelos e as diferenças entre eles estão na página de ressonância magnética, em Soluções.",
      "Fontes: Esaote, página do G-scan Open (https://www.esaote.com/en-US/magnetic-resonance/magnetic-resonance-system/g-scan-open/); Doktor K e colaboradores, revisão sistemática sobre ressonância lombar em pé e deitada, The Spine Journal, 2025 (https://pubmed.ncbi.nlm.nih.gov/39863137/); Splendiani A e colaboradores, ressonância lombar em pé no G-scan com 4.305 pacientes, La Radiologia Medica, 2016 (https://pubmed.ncbi.nlm.nih.gov/26215713/); Tarantino U e colaboradores, ressonância lombar em pé na dor lombar aguda e crônica, Journal of Orthopaedics and Traumatology, 2013 (https://pmc.ncbi.nlm.nih.gov/articles/PMC3585839/).",
    ],
  },
  {
    slug: "mitos-e-verdades-ressonancia-magnetica",
    title: "Mitos e verdades sobre a ressonância magnética",
    excerpt:
      "Radiação, barulho, claustrofobia, metais, contraste e duração: o que é mito e o que é verdade sobre o exame, segundo a FDA, o ACR e estudos publicados.",
    date: "2026-12-11",
    category: "Educação",
    image: "/assets/hexa/img-saiba-qual-a-importancia-dos-equipamentos-de-diagnostico-por-imagem-no-setor-de-saude.jpg",
    imageWidth: 996,
    imageHeight: 664,
    content: [
      "A ressonância magnética é um exame que gera muitas dúvidas, tanto em pacientes quanto em quem administra uma clínica. Algumas preocupações têm fundamento. Outras não.",
      "Reunimos as mais comuns, com o que dizem a FDA, agência reguladora dos Estados Unidos, o portal RadiologyInfo, mantido pela Sociedade Radiológica da América do Norte (RSNA) e pelo Colégio Americano de Radiologia (ACR), e estudos publicados. As orientações para cada caso são sempre do médico e da equipe do serviço.",
      "## “A ressonância usa radiação”: mito",
      "A ressonância forma imagens com um campo magnético forte e ondas de radiofrequência. Segundo a FDA, as imagens são feitas sem radiação ionizante, e o paciente não fica exposto aos efeitos dela. Essa é uma diferença em relação ao raio X e à tomografia.",
      "Isso não quer dizer que o exame dispense cuidados. A FDA explica que a energia de radiofrequência pode aquecer o corpo e que implantes podem esquentar e causar queimaduras. Tatuagens e adesivos de medicamento também devem ser informados, porque podem irritar ou queimar a pele durante o exame.",
      "## “O exame é barulhento”: verdade",
      "Durante a aquisição, o aparelho faz batidas altas. A FDA alerta que esse ruído pode prejudicar a audição sem a proteção adequada. Por isso o paciente recebe protetor auricular ou fones. O barulho é normal e não indica problema.",
      "A intensidade varia entre equipamentos. Uma revisão sobre ressonância de baixo campo, publicada em 2019, aponta ruído acústico menor nesses sistemas, porque as forças sobre as bobinas de gradiente são menores.",
      "## “Quem tem claustrofobia não consegue fazer o exame”: mito, na maioria dos casos",
      "A claustrofobia é real. A FDA reconhece que alguns pacientes acham o interior do aparelho pequeno demais. O RadiologyInfo afirma que, com preparo e informação sobre o que esperar, quase sempre é possível completar o exame. Segundo o mesmo portal, cerca de uma em cada vinte pessoas pode precisar de um sedativo leve.",
      "Os aparelhos abertos são uma opção para parte desses pacientes, mas a FDA observa que nem todo sistema faz todos os exames. E eles não resolvem tudo. Num ensaio clínico randomizado publicado em 2011, com 174 pacientes com risco elevado de claustrofobia, houve eventos de claustrofobia em 26% dos pacientes no aparelho aberto e em 39% no aparelho de túnel curto. A diferença não foi estatisticamente significativa, e os autores concluem que mesmo aparelhos recentes não impedem a claustrofobia.",
      "Quem tem medo de espaços fechados deve avisar o médico e a equipe antes do exame.",
      "## “Quem tem metal no corpo não pode fazer ressonância”: depende",
      "O campo magnético atrai objetos magnéticos, que podem ser puxados para dentro do aparelho. Por isso há uma triagem antes de entrar na sala. Para implantes, a FDA é clara: o paciente não deve fazer o exame sem que o dispositivo tenha sido identificado com precisão.",
      "Ter um implante, porém, não impede o exame por si só. Há dispositivos classificados como condicionais para ressonância (MR Conditional), que podem ser usados com segurança se o ambiente atender às condições de uso definidas para eles. O RadiologyInfo cita versões mais novas de marcapassos, desfibriladores, neuroestimuladores, implantes cocleares e bombas de medicação entre os dispositivos aceitos, desde que a equipe saiba o nome e o fabricante exatos. Se tiver o cartão do implante, leve-o ao exame.",
      "## “O contraste da ressonância é o mesmo da tomografia”: mito",
      "Só alguns exames de ressonância usam contraste. Quando ele é necessário, em geral é um agente à base de gadolínio, aplicado na veia. Segundo o RadiologyInfo, ele não contém iodo e, por isso, raramente causa reação alérgica.",
      "Há cuidados. Em pacientes com doença renal grave, o contraste pode não ser usado, por causa da fibrose sistêmica nefrogênica, uma complicação rara. Há evidência de que pequenas quantidades de gadolínio ficam retidas em órgãos, incluindo o cérebro. O RadiologyInfo afirma que não há efeitos negativos conhecidos disso, mas o médico pode levar a retenção em conta. Na gestação, o contraste costuma ser evitado. Doença renal, transplante renal e doença hepática devem ser informados antes do exame.",
      "## “O exame demora muito”: depende do exame",
      "Segundo o RadiologyInfo, a maioria dos exames de ressonância leva de 15 a 45 minutos, e alguns podem chegar a uma hora ou mais. O serviço informa a duração prevista de cada exame.",
      "## O que isso significa para a clínica",
      "Para quem administra um serviço de ressonância, essas dúvidas fazem parte da rotina. Triagem de segurança, orientação ao paciente antes do exame e escolha do equipamento de acordo com o perfil de exames e de pacientes andam juntas.",
      "A Hexamedical trabalha com a linha de ressonância aberta da Esaote e cuida do projeto da sala, da instalação e da manutenção dos equipamentos. Os modelos estão na página de ressonância magnética, em Soluções.",
      "Fontes: FDA, benefícios e riscos da ressonância magnética (https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks); FDA, o que o paciente deve saber antes do exame (https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/what-patients-should-know-having-mri-exam); RadiologyInfo (RSNA e ACR), segurança em ressonância magnética (https://www.radiologyinfo.org/en/info/safety-mr); RadiologyInfo (RSNA e ACR), segurança dos meios de contraste (https://www.radiologyinfo.org/en/info/safety-contrast); Enders J e colaboradores, ensaio randomizado sobre claustrofobia em aparelho aberto e de túnel curto, PLoS One, 2011 (https://pmc.ncbi.nlm.nih.gov/articles/PMC3161742/); Marques JP e colaboradores, revisão sobre ressonância de baixo campo, Journal of Magnetic Resonance Imaging, 2019 (https://pmc.ncbi.nlm.nih.gov/articles/PMC6590434/).",
    ],
  },
  {
    slug: "ressonancia-magnetica-baixo-campo",
    title: "Ressonância magnética de baixo campo: o que é, onde faz sentido e quais são os limites",
    excerpt:
      "Sistemas de baixo campo e dedicados custam menos para instalar e operar e podem ser úteis no exame de extremidades. Veja o que dizem a literatura e o fabricante, e o que muda em relação ao alto campo.",
    date: "2026-12-11",
    category: "Guia",
    image: "/assets/hexa/magnifico-open.jpg",
    imageWidth: 600,
    imageHeight: 500,
    content: [
      "A intensidade do campo magnético, medida em tesla (T), é uma das características que mais diferenciam os aparelhos de ressonância. Nos últimos 40 anos, a tendência foi aumentar o campo. Segundo uma revisão de física de ressonância publicada em 2019, isso trouxe grandes ganhos de qualidade de dados e de valor diagnóstico, mas os sistemas de 1,5 T e 3 T continuam relativamente caros.",
      "Os sistemas de campo mais baixo seguiram em uso e evoluíram. Este artigo explica o que eles são, onde fazem sentido e o que considerar antes de escolher.",
      "## O que é baixo campo",
      "Não há uma definição única. A revisão de 2019 chama de baixo campo os sistemas entre 0,25 T e 1 T. Uma revisão de 2007 sobre ressonância musculoesquelética usa outra divisão: baixo campo abaixo de 0,5 T, médio campo de 0,5 T a 1 T e alto campo acima de 1 T.",
      "Segundo a revisão de 2019, quase todos os sistemas de baixo campo no mercado usam ímã permanente de neodímio-ferro-boro. Muitos também são dedicados, ou seja, feitos para uma parte do corpo, como as extremidades, ou para o exame musculoesquelético.",
      "## Onde faz sentido",
      "Musculoesquelético e extremidades. A revisão de 2007 afirma que aparelhos pequenos, de baixo custo e fáceis de instalar podem ser muito úteis para examinar os membros superiores e inferiores, do ombro aos dedos e do quadril aos pés.",
      "Custo de instalação e operação. A revisão de 2019 aponta o custo menor como a primeira vantagem do baixo campo. Nos sistemas supercondutores, o ímã responde por parte significativa do custo, e há gastos com recarga de hélio e manutenção do criostato. O ímã permanente dispensa sistema de refrigeração, e a quase ausência de campo disperso reduz muito as exigências de instalação. Os autores citam ainda reparo e troca de módulos relativamente baratos.",
      "Na linha da Esaote, o O-scan SMART é descrito pelo fabricante como um sistema de 0,31 T, sem hélio, com consumo abaixo de 1 kW e área de 9 m², voltado ao exame das extremidades. O Magnifico Open usa ímã permanente, que a Esaote associa a custo operacional baixo, com consumo abaixo de 3 kW e sala do ímã de 20 m².",
      "Conforto e acesso. Segundo a revisão de 2019, uma das principais aplicações desses aparelhos é examinar com mais conforto pacientes com claustrofobia. O mesmo texto cita ruído acústico menor, menos limitação de SAR, a taxa de absorção específica ligada ao aquecimento por radiofrequência, e artefatos menores perto de implantes metálicos, o que permite obter imagens mais perto deles.",
      "## Os limites",
      "A principal limitação é física. O sinal da ressonância cai com o campo magnético. A revisão de 2019 explica que o sinal tem dependência quadrática do campo e que, ao reduzir o campo, o tempo de aquisição necessário cresce mais do que proporcionalmente. Na prática, há uma troca entre tempo de exame, resolução e qualidade do sinal.",
      "Também há limites de aplicação. A FDA lembra que nem todo sistema de ressonância consegue fazer todos os exames. Por isso, a escolha do equipamento parte da lista de exames que a clínica pretende oferecer.",
      "E a evidência ainda está em construção. Uma revisão de 2023 na revista Radiology, sobre tecnologias emergentes em imagem musculoesquelética, afirma que os aparelhos modernos de baixo campo podem ser uma alternativa mais conveniente e econômica na prática clínica. Os mesmos autores dizem que os resultados preliminares dessas tecnologias são encorajadores, mas que ainda é preciso investigar se elas levam a desempenho diagnóstico maior.",
      "## Baixo campo e alto campo, lado a lado",
      "Os dois não cumprem o mesmo papel. O alto campo oferece mais sinal, o que abre margem para resolução e tempo de exame. A revisão de 2007 lembra que, nos Estados Unidos, a maior parte dos exames é feita em aparelhos de alto campo e de corpo inteiro. O baixo campo troca parte desse sinal por custo menor, instalação mais simples e, em muitos modelos, desenho aberto.",
      "A pergunta útil para a clínica não é qual campo é melhor, e sim qual equipamento atende os exames que ela quer fazer, no espaço e no orçamento disponíveis. Para extremidades e musculoesquelético, um sistema dedicado de baixo campo pode fazer sentido. Para um conjunto amplo de exames, a análise muda. A indicação de cada exame continua sendo do médico.",
      "A Hexamedical trabalha com a linha de ressonância aberta da Esaote, do O-scan SMART ao Magnifico Open, e cuida do projeto da sala, da instalação e da manutenção. A comparação entre os modelos está na página de ressonância magnética, em Soluções.",
      "Fontes: Esaote, página do O-scan SMART (https://www.esaote.com/en-US/magnetic-resonance/magnetic-resonance-system/o-scan-smart/); Esaote, página do Magnifico Open (https://www.esaote.com/en-US/magnetic-resonance/magnetic-resonance-system/magnifico-open/); Marques JP e colaboradores, revisão sobre ressonância de baixo campo, Journal of Magnetic Resonance Imaging, 2019 (https://pmc.ncbi.nlm.nih.gov/articles/PMC6590434/); Ghazinoor S e colaboradores, ressonância musculoesquelética de baixo campo, Journal of Magnetic Resonance Imaging, 2007 (https://pubmed.ncbi.nlm.nih.gov/17260396/); Kijowski R e Fritz J, tecnologias emergentes em ressonância e tomografia musculoesquelética, Radiology, 2023 (https://pubmed.ncbi.nlm.nih.gov/36413131/); FDA, benefícios e riscos da ressonância magnética (https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks).",
    ],
  },
];

/** Só os publicados (sem rascunho), do mais novo ao mais antigo (datas AAAA-MM-DD ordenam como texto). */
export const publishedNewestFirst = (posts: BlogPost[]): BlogPost[] =>
  posts.filter((post) => !post.draft).sort((a, b) => b.date.localeCompare(a.date));

/** Os artigos que o site mostra hoje. */
export const publishedPosts: BlogPost[] = publishedNewestFirst(blogPosts);

/** "10 de maio de 2025", sempre em UTC para a data não andar com o fuso do leitor. */
export const formatPostDate = (date: string) =>
  new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
