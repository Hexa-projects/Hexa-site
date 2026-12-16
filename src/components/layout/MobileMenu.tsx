import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Mail, X } from "lucide-react";
import { whatsappHref } from "@/data/home";
import { COMMERCIAL_EMAIL } from "@/data/pages/company";
import SiteSearch from "./SiteSearch";
import NavAnchor from "./NavAnchor";
import SiteBrand from "./SiteBrand";
import { useSite } from "./SiteContext";
import WhatsAppIcon from "./WhatsAppIcon";

type Props = { focusSearch: boolean; onClose: () => void };

/** Menu em tela cheia do celular: busca no topo, um grupo por especialidade embaixo. */
const MobileMenu = ({ focusSearch, onClose }: Props) => {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const site = useSite();
  const { navigation } = site;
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
        <SiteBrand width={108} height={28} onClick={onClose} />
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
                  <NavAnchor item={item} onClick={onClose}>
                    {item.label}
                  </NavAnchor>
                </h2>
                <ul className="mm-rows">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <NavAnchor item={child} onClick={onClose}>
                        {child.label}
                      </NavAnchor>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <ul className="mm-rows">
                <li>
                  <NavAnchor item={item} onClick={onClose}>
                    {item.label}
                  </NavAnchor>
                </li>
              </ul>
            )}
          </section>
        ))}
      </SiteSearch>

      <div className="mobile-menu__actions">
        <a className="mobile-dock__btn mobile-dock__btn--wa" href={whatsappHref(site.whatsappMessage)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> WhatsApp
        </a>
        <a className="mobile-dock__btn" href={`mailto:${COMMERCIAL_EMAIL}`}>
          <Mail aria-hidden="true" /> E-mail
        </a>
      </div>
    </div>
  );
};

export default MobileMenu;
