import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import PageShell from "@/components/page/PageShell";
import CareverseLeadForm, { type CareverseLeadFormHandle } from "@/components/careverse/CareverseLeadForm";
import { careverse, careverseMedia as media } from "@/data/pages/careverse";
import { gsap, ScrollTrigger } from "@/lib/motion";
import "@/styles/careverse-landing.css";

/** As três telas das soluções, na ordem dos capítulos (o "Ampliar imagem" usa as mesmas da landing). */
const clinicalImages = [
  { src: media.coronarydoc, width: 1526, height: 655, alt: "Interface CoronaryDoc com reconstrução coronariana e cortes de tomografia", title: "CoronaryDoc · Anatomia coronariana" },
  { src: media.plaque, width: 1030, height: 705, alt: "Interface com cortes transversais e quantificação de placa", title: "Análise de placa" },
  { src: media.ctffr, width: 1532, height: 712, alt: "CT-FFR com mapa tridimensional de coronárias e curvas funcionais", title: "CT-FFR · Avaliação funcional" },
];
const stageLabels = ["ANATOMIA CORONARIANA", "ANÁLISE DE PLACA", "AVALIAÇÃO FUNCIONAL"];

/** Mesmas condições da landing (app.js), sempre sem movimento quando a pessoa pede movimento reduzido. */
const MOTION = "(prefers-reduced-motion: no-preference)";
const STORY = "(min-width: 851px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";
const NARROW = "(max-width: 850px) and (prefers-reduced-motion: no-preference), (max-height: 619px) and (prefers-reduced-motion: no-preference)";

const prefersReduced = () => typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const openDialog = (dialog: HTMLDialogElement | null) => {
  if (!dialog || dialog.open) return;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.style.overflow = "hidden";
};
const closeDialog = (dialog: HTMLDialogElement | null) => {
  if (!dialog) return;
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
};
/** Clique no fundo escurecido (fora da caixa do diálogo) fecha, como na landing. */
const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
  const dialog = event.currentTarget;
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeDialog(dialog);
};

/**
 * /solucoes/careverse: a landing do Careverse Digital Heart™ (careverse-site, /lp/careverse) dentro do cabeçalho e do
 * rodapé do site. Mesmo desenho, mesmos textos e mesmas seções; o CSS da landing vive isolado sob .cv-landing
 * (src/styles/careverse-landing.css). Os movimentos de rolagem são os da landing, com GSAP e ScrollTrigger, sem a
 * rolagem suave (Lenis) que o site não usa.
 */
const CareversePage = () => {
  const root = useRef<HTMLDivElement>(null);
  const form = useRef<CareverseLeadFormHandle>(null);
  const privacyDialog = useRef<HTMLDialogElement>(null);
  const imageDialog = useRef<HTMLDialogElement>(null);
  const imageOpener = useRef<HTMLElement | null>(null);
  const activeStage = useRef(0);
  const [stage, setStage] = useState(0);
  /** Nada ampliado ainda: o diálogo nasce como na landing ("Visualização ampliada"). */
  const [zoom, setZoom] = useState<number | null>(null);
  const [original, setOriginal] = useState(false);
  const navigate = useNavigate();
  const { search } = useLocation();

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const $ = <T extends Element>(selector: string) => scope.querySelector<T>(selector);
      const $$ = <T extends Element>(selector: string) => Array.from(scope.querySelectorAll<T>(selector));
      const setLabel = (i: number) => {
        activeStage.current = i;
        setStage(i);
      };
      const mm = gsap.matchMedia();

      mm.add(MOTION, () => {
        const hero = $(".cv-hero");
        // O cabeçalho do site vem antes da abertura: o movimento começa no topo da página, como na landing.
        gsap.to($(".cv-hero-art"), { scale: 1.12, yPercent: 12, ease: "none", scrollTrigger: { trigger: hero, start: 0, end: "bottom top", scrub: 0.6 } });
        gsap.to($(".cv-hero-copy h1"), { y: -18, ease: "none", scrollTrigger: { trigger: hero, start: 0, end: "bottom 15%", scrub: 0.5 } });
        const statement = $(".cv-statement");
        gsap.from(statement, { y: 24, clipPath: "inset(0 0 28% 0)", ease: "none", scrollTrigger: { trigger: statement, start: "top 88%", end: "bottom 48%", scrub: 0.35 } });
      });

      mm.add(STORY, () => {
        scope.classList.add("cv-motion-story");
        const chapters = $$<HTMLElement>(".cv-chapter");
        const images = $$<HTMLElement>(".cv-stage-image");
        gsap.set(images, { opacity: 0 });
        gsap.set(images[0], { opacity: 1 });
        chapters.slice(1).forEach((chapter, index) => {
          const i = index + 1;
          gsap
            .timeline({ scrollTrigger: { trigger: chapter, start: "top 85%", end: "top 25%", scrub: 0.65 } })
            .to(images[i - 1], { opacity: 0, scale: 0.96, ease: "none" }, 0)
            .fromTo(images[i], { opacity: 0, scale: 1.06, y: 18 }, { opacity: 1, scale: 1, y: 0, ease: "none", immediateRender: false }, 0);
          ScrollTrigger.create({ trigger: chapter, start: "top 55%", onEnter: () => setLabel(i), onLeaveBack: () => setLabel(i - 1) });
        });
        gsap.to($(".cv-stage-track span"), { scaleX: 1, ease: "none", scrollTrigger: { trigger: $(".cv-story-layout"), start: "top 55%", end: "bottom 70%", scrub: 0.2 } });
        ScrollTrigger.refresh();
        return () => {
          scope.classList.remove("cv-motion-story");
          setLabel(0);
        };
      });

      mm.add(NARROW, () => {
        for (const visual of $$<HTMLElement>(".cv-inline-visual")) {
          gsap.fromTo(visual, { y: 20 }, { y: 0, ease: "none", scrollTrigger: { trigger: visual, start: "top 95%", end: "top 35%", scrub: 0.3 } });
        }
      });

      // A fonte da landing muda a altura dos blocos: as posições dos gatilhos são recalculadas quando ela chega.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => mm.revert();
    },
    { scope: root },
  );

  // Diálogos: ao fechar, a página volta a rolar e o foco volta para quem abriu.
  useEffect(() => {
    const dialogs = [privacyDialog.current, imageDialog.current].filter((d): d is HTMLDialogElement => !!d);
    const onClose = () => {
      if (!dialogs.some((d) => d.open)) document.body.style.overflow = "";
      imageOpener.current?.focus({ preventScroll: true });
      imageOpener.current = null;
    };
    dialogs.forEach((d) => d.addEventListener("close", onClose));
    return () => {
      dialogs.forEach((d) => d.removeEventListener("close", onClose));
      document.body.style.overflow = "";
    };
  }, []);

  const showPrivacy = useCallback((opener: HTMLElement) => {
    imageOpener.current = opener;
    openDialog(privacyDialog.current);
  }, []);

  const showImage = (event: MouseEvent<HTMLButtonElement>, index: number | "active") => {
    imageOpener.current = event.currentTarget;
    setZoom(index === "active" ? activeStage.current : index);
    setOriginal(false);
    openDialog(imageDialog.current);
    imageDialog.current?.querySelector(".cv-image-scroll")?.scrollTo?.(0, 0);
    imageDialog.current?.querySelector<HTMLButtonElement>(".cv-image-dialog-close")?.focus({ preventScroll: true });
  };

  // Âncoras da página (#solucoes, #demonstracao...): deslizam até a seção pelo roteador, sem perder a campanha do endereço.
  const onAnchor = (event: MouseEvent<HTMLDivElement>) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.dataset.interest) form.current?.prefill(link.dataset.interest);
    const id = link.getAttribute("href")!.slice(1);
    const target = root.current?.querySelector<HTMLElement>(`[id="${id}"]`);
    if (!target) return;
    event.preventDefault();
    navigate({ search, hash: id });
    // O foco acompanha a rolagem, como na landing, para quem navega pelo teclado.
    const temporary = !target.hasAttribute("tabindex");
    if (temporary) {
      target.setAttribute("tabindex", "-1");
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
    target.focus({ preventScroll: true });
  };

  const refresh = () => {
    if (!prefersReduced()) ScrollTrigger.refresh();
  };

  const zoomed = zoom === null ? { ...clinicalImages[0], alt: "Interface CoronaryDoc ampliada", title: "Visualização ampliada" } : clinicalImages[zoom];

  return (
    <PageShell title={careverse.title} description={careverse.description}>
      <div ref={root} className="cv-landing" onClick={onAnchor}>
        <section id="inicio" className="cv-hero" aria-labelledby="cv-hero-title">
          {/* Batida do coração, como na HexaImaging: o invólucro pulsa e o GSAP segue mexendo só na imagem (rolagem). */}
          <div className="cv-hero-beat">
            <img
              className="cv-hero-art"
              src={media.heart1536}
              srcSet={`${media.heart768} 768w, ${media.heart1536} 1536w`}
              sizes="(max-width: 850px) 160vw, 100vw"
              alt="Ilustração conceitual de um coração em azul e cobre"
              width={1536}
              height={1024}
              // React 18 não conhece `fetchPriority`; o atributo vai em minúsculas.
              {...({ fetchpriority: "high" } as Record<string, string>)}
            />
          </div>
          <div className="cv-hero-shade" aria-hidden="true" />
          <div className="cv-container cv-hero-inner">
            <div className="cv-hero-copy">
              <p className="cv-eyebrow cv-hero-label">Digital Heart™</p>
              <h1 id="cv-hero-title">Um novo olhar para cada coração</h1>
              <div className="cv-hero-description">
                <p>Explore o potencial da IA nas suas análises de angiografia coronariana, muito além da anatomia.</p>
              </div>
            </div>
            <div className="cv-hero-bottom">
              <a className="cv-scroll-hint" href="#visao">
                EXPLORE AO ROLAR <span aria-hidden="true">↓</span>
              </a>
              <span className="cv-micro">INTELIGÊNCIA ARTIFICIAL EM CARDIOLOGIA</span>
            </div>
          </div>
        </section>

        <section id="visao" className="cv-section cv-light cv-intro-section">
          <div className="cv-container">
            <p className="cv-eyebrow">Inteligência Artificial em Cardiologia</p>
            <h2 className="cv-statement">Existe mais em cada exame. Da anatomia à função coronariana, com mais contexto para a análise.</h2>
            <div className="cv-intro-bottom">
              <span className="cv-micro">
                TECNOLOGIA QUE APOIA.
                <br />O ESPECIALISTA NO CENTRO.
              </span>
              <p>
                O Careverse Digital Heart™ reúne IA avançada para quantificar, reconstruir e estruturar dados cardiovasculares, mantendo o especialista no
                centro de cada conduta.
              </p>
              <a href="#solucoes" className="cv-round-link" aria-label="Explorar as três soluções">
                ↓
              </a>
            </div>
          </div>
        </section>

        <section id="solucoes" className="cv-solutions-section">
          <div className="cv-container cv-section-heading">
            <p className="cv-eyebrow">Digital Heart™</p>
            <h2>
              Uma jornada.
              <br />
              <span className="cv-muted">Três perspectivas.</span>
            </h2>
            <div className="cv-experience-links">
              <a className="cv-text-link" href="#anatomia">
                Anatomia ↘
              </a>
              <a className="cv-text-link" href="#placa">
                Análise de Placa ↘
              </a>
              <a className="cv-text-link" href="#funcao">
                Função Cardíaca ↘
              </a>
              <a className="cv-text-link cv-skip-experience" href="#fluxo">
                Pular experiência ↓
              </a>
            </div>
          </div>
          <div className="cv-container cv-story-layout">
            <div className="cv-story-chapters">
              <article id="anatomia" className="cv-chapter" data-chapter="0">
                <div className="cv-chapter-copy">
                  <p className="cv-eyebrow">
                    <span>01 / 03</span> CORONARYDOC + CÁLCIO
                  </p>
                  <h3>
                    Anatomia.
                    <br />
                    <span className="cv-muted">Estruture a leitura.</span>
                  </h3>
                  <p>Mapeie a anatomia coronariana e quantifique estenoses com um fluxo estruturado para análise de CCTA.</p>
                  <ul>
                    <li>Mapeamento vascular 3D automatizado para apoiar a análise</li>
                    <li>Cálculo do Score de Cálcio (Agatston) com menor dependência de etapas manuais</li>
                    <li>Apoio à classificação CAD-RADS e ao relatório estruturado</li>
                  </ul>
                  <a className="cv-text-link" href="#demonstracao" data-interest="coronarydoc">
                    Fale com um especialista
                  </a>
                </div>
                <figure className="cv-inline-visual">
                  <button className="cv-image-expand" type="button" aria-label="Ampliar imagem de CoronaryDoc" onClick={(e) => showImage(e, 0)}>
                    Ampliar imagem <span aria-hidden="true">⤢</span>
                  </button>
                  <img src={media.coronarydoc} alt={clinicalImages[0].alt} width={1526} height={655} loading="lazy" />
                  <figcaption>CoronaryDoc • imagem do software</figcaption>
                </figure>
              </article>
              <article id="placa" className="cv-chapter" data-chapter="1">
                <div className="cv-chapter-copy">
                  <p className="cv-eyebrow">
                    <span>02 / 03</span> ANÁLISE DE PLACA
                  </p>
                  <h3>
                    Análise de Placa.
                    <br />
                    <span className="cv-muted">Vá além da estenose.</span>
                  </h3>
                  <p>Quantifique o grau de estenose e caracterize a carga de placa para apoiar a avaliação de risco e o acompanhamento do tratamento.</p>
                  <ul>
                    <li>Mensuração da carga total e do volume de placa para acompanhamento longitudinal</li>
                    <li>Diferenciação de componentes lipídicos, fibrosos e calcificados</li>
                    <li>Dados estruturados para apoiar a discussão e a decisão clínica</li>
                  </ul>
                  <a className="cv-text-link" href="#demonstracao" data-interest="plaque">
                    Fale com um especialista
                  </a>
                </div>
                <figure className="cv-inline-visual">
                  <button className="cv-image-expand" type="button" aria-label="Ampliar imagem de análise de placa" onClick={(e) => showImage(e, 1)}>
                    Ampliar imagem <span aria-hidden="true">⤢</span>
                  </button>
                  <img src={media.plaque} alt={clinicalImages[1].alt} width={1030} height={705} loading="lazy" />
                  <figcaption>Análise de placa • imagem do software</figcaption>
                </figure>
              </article>
              <article id="funcao" className="cv-chapter" data-chapter="2">
                <div className="cv-chapter-copy">
                  <p className="cv-eyebrow">
                    <span>03 / 03</span> CAREVERSE CT-FFR
                  </p>
                  <h3>
                    Função Cardíaca.
                    <br />
                    <span className="cv-muted">Acrescente contexto funcional.</span>
                  </h3>
                  <p>Complete a avaliação anatômica com informações funcionais para apoiar o manejo do paciente, quando indicado.</p>
                  <ul>
                    <li>Reconstrução 3D com dinâmica de fluidos computacional</li>
                    <li>Mapa de FFR e curvas ao longo dos vasos</li>
                    <li>Relatórios gráficos e textuais exportáveis</li>
                  </ul>
                  <a className="cv-text-link" href="#demonstracao" data-interest="ctffr">
                    Fale com um especialista
                  </a>
                </div>
                <figure className="cv-inline-visual">
                  <button className="cv-image-expand" type="button" aria-label="Ampliar imagem de CT-FFR" onClick={(e) => showImage(e, 2)}>
                    Ampliar imagem <span aria-hidden="true">⤢</span>
                  </button>
                  <img src={media.ctffr} alt={clinicalImages[2].alt} width={1532} height={712} loading="lazy" />
                  <figcaption>CT-FFR • imagem do software</figcaption>
                </figure>
              </article>
            </div>
            <div className="cv-story-stage" role="region" aria-label="Imagem do módulo em destaque">
              <div className="cv-stage-top">
                <span className="cv-micro">DIGITAL HEART™</span>
                <span className="cv-stage-count cv-micro">{`0${stage + 1} / 03`}</span>
              </div>
              <button className="cv-image-expand cv-stage-expand" type="button" onClick={(e) => showImage(e, "active")}>
                Ampliar imagem <span aria-hidden="true">⤢</span>
              </button>
              <div className="cv-stage-images">
                <img loading="lazy" decoding="async" className="cv-stage-image" src={media.coronarydoc} alt="Interface CoronaryDoc com reconstrução coronariana e cortes de tomografia" width={1526} height={655} />
                <img loading="lazy" decoding="async" className="cv-stage-image" src={media.plaque} alt="Interface Careverse para caracterização e quantificação de placa" width={1030} height={705} />
                <img loading="lazy" decoding="async" className="cv-stage-image" src={media.ctffr} alt="Interface Careverse CT-FFR com mapa tridimensional e curvas funcionais" width={1532} height={712} />
              </div>
              <div className="cv-stage-bottom">
                <span className="cv-stage-label cv-micro">{stageLabels[stage]}</span>
                <span className="cv-micro">MATERIAL CAREVERSE</span>
              </div>
              <div className="cv-stage-track">
                <span />
              </div>
            </div>
          </div>
          <p className="cv-container cv-section-note">
            Recursos conforme indicação, instruções de uso e status regulatório aplicável. A interpretação e a decisão clínica são médicas.
          </p>
        </section>

        <section id="fluxo" className="cv-section cv-light cv-workflow-section" aria-labelledby="cv-workflow-title">
          <div className="cv-container">
            <div className="cv-process-heading">
              <div>
                <p className="cv-eyebrow">Como funciona</p>
                <h2 id="cv-workflow-title">
                  Da imagem ao relatório.
                  <br />
                  <span className="cv-muted">Em quatro etapas.</span>
                </h2>
              </div>
              <p className="cv-process-summary">A IA apoia o processamento. Você revisa os achados e conduz a decisão clínica.</p>
            </div>
            <ol className="cv-process-steps" aria-label="Etapas do fluxo de trabalho">
              {[
                ["01", "Conecte o exame", "Você conecta as imagens de angiotomografia coronariana ao fluxo via DICOM/PACS."],
                ["02", "Processe com IA", "A plataforma apoia a reconstrução vascular e organiza os dados para análise."],
                ["03", "Revise os achados", "Você revisa e edita os achados considerando o contexto clínico."],
                ["04", "Gere o relatório", "Você gera informações estruturadas e integra o resultado ao fluxo da instituição."],
              ].map(([number, title, text]) => (
                <li key={number}>
                  <span className="cv-step-number" aria-hidden="true">
                    {number}
                  </span>
                  <div className="cv-step-content">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="cv-integration-note">
              <p>A compatibilidade e os requisitos de integração são avaliados para cada instituição.</p>
              <a className="cv-text-link" href="#demonstracao">
                Fale com um especialista <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section id="evidencias" className="cv-section cv-research-section" aria-labelledby="cv-research-title">
          <div className="cv-container">
            <div className="cv-research-heading">
              <div>
                <p className="cv-eyebrow">Evidência científica</p>
                <h2 id="cv-research-title">
                  Estudos sobre anatomia,
                  <br />
                  placa e função.
                </h2>
              </div>
              <p>Explore publicações sobre análise automatizada de CCTA e CT-FFR e consulte os estudos originais.</p>
            </div>
            <section className="cv-research-group" aria-labelledby="cv-anatomy-evidence-title">
              <div className="cv-research-group-heading">
                <p className="cv-eyebrow">01 / ANATOMIA CORONARIANA E FLUXO</p>
                <h3 id="cv-anatomy-evidence-title">CoronaryDoc</h3>
              </div>
              <div className="cv-research-publications cv-research-publications-three">
                <Publication
                  id="coronarydoc"
                  href="https://pubmed.ncbi.nlm.nih.gov/34805297/"
                  image={{ src: media.coronarydoc, width: 1526, height: 655, alt: "Reconstrução coronariana do CoronaryDoc relacionada ao estudo sobre detecção automatizada de estenose" }}
                  journal="Frontiers in Cardiovascular Medicine"
                  kind="2021 · Estudo multicêntrico"
                  title="Detecção automatizada de estenose em CCTA"
                  summary="Acurácia diagnóstica e capacidade de generalização de um algoritmo automatizado baseado em deep learning."
                  cite="Xu L. et al. · 8:707508"
                  action="Ler estudo no PubMed"
                />
                <Publication
                  id="workflow"
                  href="https://pubmed.ncbi.nlm.nih.gov/35120360/"
                  image={{ src: media.coronaryCta, width: 640, height: 360, alt: "Tela Coronary CTA do Careverse com análise do grau de estenose na descendente anterior" }}
                  journal="Chinese Medical Journal"
                  kind="2022 · Estudo comparativo"
                  title="Pós-processamento e relatório em CCTA"
                  summary="Avaliação de um sistema baseado em deep learning para pós-processamento e geração de relatório diagnóstico."
                  cite="Luo N. et al. · 135(19):2366–2368"
                  action="Ler estudo no PubMed"
                />
                <Publication
                  id="plaque"
                  href="https://pubmed.ncbi.nlm.nih.gov/34895831/"
                  image={{ src: media.plaque, width: 1030, height: 705, alt: "Cortes vasculares e quantificação de placa relacionados ao estudo de detecção de estenose" }}
                  journal="Academic Radiology"
                  kind="2022 · Estudo diagnóstico"
                  title="Detecção de estenose baseada em placa"
                  summary="Comparação da avaliação por inteligência artificial com a angiografia coronária invasiva como referência."
                  cite="Yi Y. et al. · 29(Suppl 4):S49–S58"
                  action="Ler estudo no PubMed"
                />
              </div>
            </section>
            <section className="cv-research-group" aria-labelledby="cv-ctffr-evidence-title">
              <div className="cv-research-group-heading">
                <p className="cv-eyebrow">02 / AVALIAÇÃO FUNCIONAL</p>
                <h3 id="cv-ctffr-evidence-title">Careverse CT-FFR</h3>
              </div>
              <div className="cv-research-publications">
                <Publication
                  id="one"
                  href="https://pubmed.ncbi.nlm.nih.gov/38637226/"
                  image={{ src: media.ctffr, width: 1532, height: 712, alt: "Mapa tridimensional de CT-FFR relacionado ao estudo de desempenho diagnóstico e prognóstico" }}
                  journal="Science Bulletin"
                  kind="2024 · Estudo clínico"
                  title="Desempenho diagnóstico e prognóstico"
                  summary="Estudo sobre CT-FFR por inteligência artificial."
                  cite="Guo B. et al. · 69(10):1472–1485"
                  action="Ler estudo no PubMed"
                />
                <Publication
                  id="two"
                  href="https://pubs.rsna.org/doi/10.1148/radiol.233354"
                  image={{ src: media.coronaryTree, width: 748, height: 650, alt: "Árvore coronariana em 3D com o mapa de CT-FFR por cores" }}
                  contain
                  journal="Radiology"
                  kind="2024 · Ensaio randomizado"
                  title="Efetividade na prática clínica"
                  summary="Ensaio de uma estratégia com CT-FFR automatizado."
                  cite="Guo B. et al. · 313(1):e233354"
                  action="Ler estudo na Radiology"
                />
              </div>
            </section>
            <p className="cv-research-note">A aplicabilidade depende da população, indicação, qualidade do exame e instruções de uso.</p>
            <div className="cv-resource-download">
              <div>
                <h3>Folder do Coração Digital</h3>
                <p>Módulos, recursos e fluxo de integração em um único PDF.</p>
              </div>
              <a className="cv-button" href={media.folder} download="Careverse-Hexamedical-Coracao-Digital.pdf">
                Baixar folder (PDF) <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <section id="parceria" className="cv-section cv-partnership-section">
          <div className="cv-container">
            <h2>
              Inteligência que conecta.
              <br />
              <span className="cv-muted">Uma parceria que transforma.</span>
            </h2>
            <div className="cv-partnership-bottom">
              <div className="cv-brand-pair">
                <img className="cv-hexa-logo" src={media.hexaLogo} alt="Hexamedical" width={170} height={51} />
                <span className="cv-brand-cross" aria-hidden="true">
                  |
                </span>
                <img className="cv-careverse-logo" src={media.careverseLogo} alt="Careverse" width={147} height={37} />
              </div>
              <p>
                A inteligência artificial da Careverse encontra a solidez da Hexamedical em diagnóstico por imagem. Mais contexto para os seus laudos e novas
                possibilidades para sua equipe.
              </p>
            </div>
          </div>
        </section>

        <section id="duvidas" className="cv-section cv-container cv-faq-section">
          <div className="cv-faq-intro">
            <p className="cv-eyebrow">Perguntas frequentes</p>
            <h2>
              Clareza antes
              <br />
              <span className="cv-muted">do próximo passo.</span>
            </h2>
            <p>Uma boa conversa começa com informação.</p>
            <a href="#demonstracao" className="cv-text-link">
              Fale com um especialista
            </a>
          </div>
          <div className="cv-faq-list">
            {[
              [
                "O que é o Careverse Digital Heart™?",
                "É um conjunto de soluções de inteligência artificial para apoiar o pós-processamento e a análise cardiovascular. O material apresenta anatomia coronariana, score de cálcio, análise de placa e avaliação funcional por CT-FFR.",
              ],
              [
                "A IA substitui a interpretação médica?",
                "Não. A IA apoia a organização, o processamento e a análise das imagens. O fluxo inclui revisão e edição médica antes da emissão do relatório. A interpretação e a decisão clínica permanecem com o profissional de saúde.",
              ],
              [
                "Como o CT-FFR complementa a CCTA?",
                "A CCTA permite avaliar a anatomia das coronárias. O CT-FFR utiliza essas imagens para acrescentar informação funcional não invasiva, incluindo um mapa ao longo dos vasos e curvas associadas. Seu uso depende da indicação clínica e das instruções de uso.",
              ],
              [
                "A solução se integra ao PACS da instituição?",
                "O fluxo apresentado no material contempla DICOM/PACS, processamento, revisão médica e relatório estruturado. A compatibilidade, a infraestrutura e os requisitos de integração devem ser avaliados com a equipe para cada instituição.",
              ],
              [
                "Como funciona a contratação?",
                "A proposta é definida a partir das necessidades da instituição, dos módulos de interesse e dos requisitos de integração. Na demonstração, a equipe pode entender sua operação e orientar os próximos passos para uma avaliação técnica e comercial.",
              ],
            ].map(([question, answer]) => (
              <details key={question} onToggle={refresh}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="demonstracao" className="cv-section cv-contact-section">
          <div className="cv-container cv-contact-layout">
            <div className="cv-contact-copy">
              <h2>
                Vamos olhar
                <br />
                <em>mais de perto?</em>
              </h2>
              <p>Conheceu a solução? Continue a conversa com a Hexamedical e veja como o Careverse Digital Heart™ pode apoiar o seu serviço.</p>
              <div className="cv-contact-detail">
                <span className="cv-signal" />
                <span>
                  Uma conversa direcionada à sua rotina.
                  <br />
                  Fale sobre módulos, fluxo e integração.
                </span>
              </div>
            </div>
            <div className="cv-contact-form-panel">
              <CareverseLeadForm ref={form} onPrivacy={showPrivacy} />
            </div>
          </div>
          {/* Ressalva do rodapé da landing: o rodapé daqui é o do site, então ela fica no fim do conteúdo. */}
          <p className="cv-container cv-section-note">
            Material institucional e de apoio comercial. Uso clínico conforme IFUs e status regulatório aplicável. A tecnologia apoia a avaliação; a
            interpretação e a decisão clínica são médicas.
          </p>
        </section>

        <dialog id="cv-privacy-dialog" ref={privacyDialog} aria-labelledby="cv-privacy-title" onClick={closeOnBackdrop}>
          <button className="cv-dialog-close" type="button" aria-label="Fechar informações de privacidade" onClick={() => closeDialog(privacyDialog.current)}>
            ×
          </button>
          <p className="cv-eyebrow">SEUS DADOS</p>
          <h2 id="cv-privacy-title">Sobre privacidade</h2>
          <p>
            Ao enviar o formulário, nome, instituição, atuação, interesse, WhatsApp, e-mail e mensagem seguem com segurança para a Hexamedical e ficam
            registrados no nosso CRM, usados só para o contato comercial sobre o Careverse Digital Heart™. Junto, registramos a página, o idioma, a campanha
            de origem (parâmetros do endereço) e o horário do seu aceite.
          </p>
          <p>
            Esta página não usa cookies de análise ou rastreamento. Você pode pedir acesso, correção ou exclusão dos seus dados pela{" "}
            <a href="/ouvidoria" target="_blank" rel="noopener noreferrer">
              Ouvidoria da Hexamedical
            </a>
            .
          </p>
          <p>
            O botão do WhatsApp é opcional: ao usá-lo, os dados vão no link da mensagem e seguem as políticas do WhatsApp. Não envie exames, informações de
            pacientes ou dados clínicos.
          </p>
          <button type="button" className="cv-button cv-privacy-dismiss" onClick={() => closeDialog(privacyDialog.current)}>
            Entendi
          </button>
        </dialog>

        <dialog id="cv-image-dialog" ref={imageDialog} aria-labelledby="cv-image-title" onClick={closeOnBackdrop}>
          <div className="cv-image-dialog-header">
            <div>
              <p className="cv-eyebrow">Imagem do software · Careverse</p>
              <h2 id="cv-image-title">{zoomed.title}</h2>
            </div>
            <button className="cv-image-dialog-close" type="button" aria-label="Fechar imagem ampliada" onClick={() => closeDialog(imageDialog.current)}>
              ×
            </button>
          </div>
          <div className="cv-image-dialog-tools">
            <button
              id="cv-image-scale"
              className="cv-inline-button"
              type="button"
              aria-pressed={original}
              onClick={() => {
                setOriginal((value) => !value);
                imageDialog.current?.querySelector(".cv-image-scroll")?.scrollTo?.(0, 0);
              }}
            >
              {original ? "Ajustar à tela" : "Ver em tamanho original"}
            </button>
            <p id="cv-image-help">Use o tamanho original para explorar os detalhes.</p>
          </div>
          <div className={original ? "cv-image-scroll cv-is-original" : "cv-image-scroll"} tabIndex={0} aria-label="Imagem ampliada; use as setas para percorrer no tamanho original">
            <img id="cv-zoom-image" src={zoomed.src} alt={zoomed.alt} width={zoomed.width} height={zoomed.height} loading="lazy" />
          </div>
        </dialog>
      </div>
    </PageShell>
  );
};

type PublicationProps = {
  id: string;
  href: string;
  image: { src: string; width: number; height: number; alt: string };
  /** A árvore coronariana (PNG com fundo preto) fica inteira, sem recorte, como na landing. */
  contain?: boolean;
  journal: string;
  kind: string;
  title: string;
  summary: string;
  cite: string;
  action: string;
};

const Publication = ({ id, href, image, contain, journal, kind, title, summary, cite, action }: PublicationProps) => (
  <a className="cv-publication" href={href} target="_blank" rel="noopener noreferrer" aria-labelledby={`cv-study-${id}-title cv-study-${id}-action`}>
    <figure className="cv-publication-media" style={contain ? { background: "#000" } : undefined}>
      <img style={contain ? { objectFit: "contain" } : undefined} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
    </figure>
    <div className="cv-publication-meta">
      <span>{journal}</span>
      <span>{kind}</span>
    </div>
    <h3 id={`cv-study-${id}-title`}>{title}</h3>
    <p>{summary}</p>
    <small>{cite}</small>
    <span className="cv-publication-action" id={`cv-study-${id}-action`}>
      {action} <span aria-hidden="true">↗</span>
      <span className="cv-sr-only">Abre em nova aba</span>
    </span>
  </a>
);

export default CareversePage;
