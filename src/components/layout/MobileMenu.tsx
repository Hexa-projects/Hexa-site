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

/** Menu em tela cheia do celular: busca no topo, os três grupos de navegação embaixo. */
const MobileMenu = ({ focusSearch, onClose }: Props) => {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const firstPath = useRef(pathname);

  useEffect(() => {
    (focusSearch ? input.current : closeButton.current)?.focus();
  }, [focusSearch]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (pathname !== firstPath.current) onClose();
  }, [pathname, onClose]);

  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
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
          <section key={item.label} className="mm-group">
            <h2>{item.label === "Empresa" ? "A Hexamedical" : item.label}</h2>
            <ul className="mm-rows">
              {(item.children ?? []).map((child) => (
                <li key={child.href}>
                  <Link to={child.href} onClick={onClose}>
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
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
