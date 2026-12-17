import { useEffect, useId, useRef, type MouseEvent } from "react";
import { X } from "lucide-react";
import SiteLeadForm, { type LeadTopic, type SiteLeadOptions } from "@/components/home/SiteLeadForm";
import "@/styles/site-lead.css";

export type { LeadTopic, SiteLeadOptions };

/**
 * Janela do formulário da triagem (docs/superpowers/specs/2026-12-16-formulario-de-contato-design.md).
 * Abre num diálogo nativo (tela cheia no celular), com o assunto do cartão já marcado; o formulário em si é o
 * SiteLeadForm, o mesmo da página /contato. Fechar durante o envio cancela a abertura do WhatsApp.
 */
const SiteLeadDialog = ({ topic, onClose, ...options }: SiteLeadOptions & { topic: LeadTopic | null; onClose: () => void }) => {
  const titleId = `${useId().replace(/:/g, "")}-title`;
  const dialog = useRef<HTMLDialogElement>(null);
  /** Diálogo aberto agora; se fechar durante o envio, o WhatsApp não abre. */
  const active = useRef(false);

  // Abrir: diálogo modal e foco no primeiro campo; o que já foi digitado continua.
  useEffect(() => {
    const node = dialog.current;
    if (!node || !topic) return;
    active.current = true;
    if (!node.open) {
      if (typeof node.showModal === "function") node.showModal();
      else node.setAttribute("open", "");
    }
    document.body.style.overflow = "hidden";
    node.querySelector<HTMLInputElement>("input[name='name']")?.focus();
  }, [topic]);

  /** Fechou (Fechar, Esc, clique fora, Voltar do Android ou fim do envio): a página volta a rolar e o cartão é solto. */
  const closed = useRef(() => {});
  closed.current = () => {
    if (!active.current) return;
    active.current = false;
    document.body.style.overflow = "";
    onClose();
  };

  // O evento nativo "close" cobre todos os jeitos de fechar; ao sair da página com o diálogo aberto, a rolagem volta.
  useEffect(() => {
    const node = dialog.current;
    const onNativeClose = () => closed.current();
    node?.addEventListener("close", onNativeClose);
    return () => {
      node?.removeEventListener("close", onNativeClose);
      document.body.style.overflow = "";
    };
  }, []);

  const close = () => {
    const node = dialog.current;
    if (node?.open && typeof node.close === "function") node.close();
    else node?.removeAttribute("open");
    closed.current();
  };

  const onBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return;
    const r = event.currentTarget.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close();
  };

  // Depois do envio: se a janela já fechou, a pessoa desistiu e o WhatsApp não abre; senão fecha e segue.
  const beforeGo = () => {
    if (!active.current) return false;
    close();
    return true;
  };

  return (
    <dialog ref={dialog} className="lead-dialog" aria-labelledby={titleId} onClick={onBackdrop}>
      <div className="lead-dialog__head">
        <h2 id={titleId}>Fale com a equipe</h2>
        <button type="button" className="lead-dialog__close" onClick={close}>
          <X aria-hidden="true" />
          <span className="sr-only">Fechar</span>
        </button>
      </div>
      <p className="lead-dialog__intro">Deixe seus dados e siga para o WhatsApp. A conversa já começa com o resumo do seu pedido.</p>
      <SiteLeadForm topic={topic} beforeGo={beforeGo} {...options} />
    </dialog>
  );
};

export default SiteLeadDialog;
