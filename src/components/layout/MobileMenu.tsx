import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { whatsappHref } from "@/data/home";
import { PHONE_TEL } from "@/data/pages/company";
import SiteSearch from "./SiteSearch";
import { WHATSAPP_MESSAGE } from "./MobileDock";
import WhatsAppIcon from "./WhatsAppIcon";

type Props = { focusSearch: boolean; onClose: () => void };

/** Menu em tela cheia do celular: busca no topo, um grupo por especialidade embaixo. */
const MobileMenu = ({ focusSearch, onClose }: Props) => {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const firstPath = useRef(pathname);

  useEffect(() => {
    (focusSearch ? input.current : closeButton.current)?.focus();
  }, [focusSearch]);

  // Ao fechar, o foco volta para quem abriu o menu (botão Menu, Buscar ou o campo da home).
  // Lido no primeiro render, antes de o efeito acima mover o foco para dentro do menu.
  const [opener] = useState(() => (document.activeElement instanceof HTMLElement ? document.activeElement : null));
  useEffect(
    () => () => {
      if (opener?.isConnected) opener.focus();
    },
    [opener],
  );

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      // Diálogo modal: o Tab circula só dentro do menu.
      if (event.key !== "Tab" || !dialog.current) return;
      const focusables = Array.from(
        dialog.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !dialog.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialog.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (pathname !== firstPath.current) onClose();
  }, [pathname, onClose]);

  return (
    <div ref={dialog} className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="mobile-menu__top">
        <Link to="/" className="site-header__brand" aria-label="Hexamedical, página inicial" onClick={onClose}>
          <img src="/assets/brand/hexamedical-logo.webp" alt="Hexamedical" width={108} height={28} className="site-header__logo" />
        </Link>
        <button ref={closeButton} type="button" className="mobile-ico" onClick={onClose} aria-label="Fechar menu">
          <X aria-hidden="true" />
        </button>
      </div>

      <SiteSearch ref={input} query={query} onQueryChange={setQuery} onNavigate={onClose}>
        {navigation.map((item) => (
          <section key={item.label} className={item.children ? "mm-group" : "mm-group mm-group--single"}>
            {item.children ? (
              <>
                <h2>
                  <Link to={item.href} onClick={onClose}>
                    {item.label}
                  </Link>
                </h2>
                <ul className="mm-rows">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link to={child.href} onClick={onClose}>
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <ul className="mm-rows">
                <li>
                  <Link to={item.href} onClick={onClose}>
                    {item.label}
                  </Link>
                </li>
              </ul>
            )}
          </section>
        ))}
      </SiteSearch>

      <div className="mobile-menu__actions">
        <a className="mobile-dock__btn mobile-dock__btn--wa" href={whatsappHref(WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> WhatsApp
        </a>
        <a className="mobile-dock__btn" href={PHONE_TEL}>
          <Phone aria-hidden="true" /> Ligar
        </a>
      </div>
    </div>
  );
};

export default MobileMenu;
