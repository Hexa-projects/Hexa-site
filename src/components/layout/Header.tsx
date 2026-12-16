import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { whatsappHref } from "@/data/home";
import { useCompactHeader } from "@/hooks/useCompactHeader";
import { COMMERCIAL_EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/data/pages/company";
import { OPEN_MENU_EVENT, openMobileMenu, type OpenMenuDetail } from "@/lib/mobileMenu";
import MobileMenu from "./MobileMenu";
import NavAnchor from "./NavAnchor";
import SiteBrand from "./SiteBrand";
import { useSite } from "./SiteContext";
import WhatsAppIcon from "./WhatsAppIcon";

const Header = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const compact = useCompactHeader();
  const [menu, setMenu] = useState<{ search: boolean } | null>(null);
  const closeMenu = useCallback(() => setMenu(null), []);
  const location = useLocation();
  const site = useSite();
  const { navigation } = site;
  // A home do site principal já tem a seção de contato: o CTA desliza até ela em vez de trocar de página.
  const contactHref = site.id === "main" && location.pathname === "/" ? "/#contato" : site.contactHref;

  useEffect(() => {
    setOpenDropdown(null);
  }, [location.pathname]);

  // A home e o botão "Buscar" pedem a abertura do menu de tela cheia pelo evento, em qualquer largura.
  useEffect(() => {
    const onOpen = (event: Event) => setMenu({ search: Boolean((event as CustomEvent<OpenMenuDetail>).detail?.search) });
    window.addEventListener(OPEN_MENU_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_MENU_EVENT, onOpen);
  }, []);

  // Some ao rolar para baixo e volta ao subir; nunca some com foco dentro.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const focusInside = header.current?.contains(document.activeElement) ?? false;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 6) return;
      setHidden(!compact && y > last && y > 160 && !focusInside);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // Ao recarregar no meio da página, o fundo já vem certo, sem esperar a primeira rolagem.
    setScrolled(window.scrollY > 24);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [compact]);

  if (compact) {
    return (
      <>
        <header ref={header} className={cn("site-header", "site-header--mobile", scrolled && "is-scrolled")}>
          <div className="site-header__inner">
            <SiteBrand width={108} height={28} />
            <button type="button" className="mobile-ico" aria-label="Buscar" onClick={() => openMobileMenu({ search: true })}>
              <Search aria-hidden="true" />
            </button>
            <a
              className="mobile-ico mobile-ico--wa"
              aria-label="WhatsApp"
              href={whatsappHref(site.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
            </a>
            <button type="button" className="mobile-ico" aria-label="Abrir menu" onClick={() => openMobileMenu()}>
              <Menu aria-hidden="true" />
            </button>
          </div>
        </header>
        {menu && <MobileMenu focusSearch={menu.search} onClose={closeMenu} />}
      </>
    );
  }

  return (
    <>
      <header
        ref={header}
        className={cn("site-header", scrolled && "is-scrolled", hidden && "is-hidden")}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="site-header__top">
          <div className="site-header__top-inner">
            <SiteBrand width={176} height={45} />

            <div className="site-header__contacts">
              <a href={PHONE_TEL} className="site-header__contact">
                <Phone aria-hidden="true" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a
                href={whatsappHref(site.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="site-header__contact"
              >
                <WhatsAppIcon />
                <span>WhatsApp</span>
              </a>
              <a href={`mailto:${COMMERCIAL_EMAIL}`} className="site-header__contact">
                <Mail aria-hidden="true" />
                <span>{COMMERCIAL_EMAIL}</span>
              </a>
            </div>

            <button type="button" className="site-header__search" aria-label="Buscar" onClick={() => openMobileMenu({ search: true })}>
              <Search aria-hidden="true" />
            </button>

            <Link to={contactHref} className="site-header__cta">
              <span>Falar com especialista</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <nav className="site-header__bar" aria-label="Navegação principal">
          <div className="site-header__bar-inner">
            {navigation.map((item) => (
              <div
                key={item.label}
                className="site-nav-item"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={(event) => {
                  if (!event.currentTarget.contains(document.activeElement)) setOpenDropdown(null);
                }}
                onFocusCapture={() => setOpenDropdown(item.label)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setOpenDropdown(null);
                  }
                }}
                onKeyDownCapture={(event) => {
                  if (event.key === "Escape") {
                    event.currentTarget.querySelector<HTMLAnchorElement>(".site-nav-link")?.focus();
                    setOpenDropdown(null);
                  }
                }}
              >
                <NavAnchor
                  item={item}
                  aria-haspopup={item.children ? "true" : undefined}
                  aria-expanded={item.children ? openDropdown === item.label : undefined}
                  className={cn(
                    "site-nav-link",
                    item.variant === "button" && "site-nav-link--button",
                    !item.external && item.variant !== "button" && location.pathname.startsWith(item.href) && "site-nav-link--active",
                    item.children && openDropdown === item.label && "is-open",
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown aria-hidden="true" />}
                </NavAnchor>

                {item.children && openDropdown === item.label && (
                  <div className="site-nav-panel">
                    {item.children.map((child) => (
                      <NavAnchor key={child.href} item={child} className={cn("site-nav-panel__link", child.image && "site-nav-panel__link--thumb")}>
                        {child.image && <img src={child.image} alt="" width={64} height={48} loading="lazy" className="site-nav-panel__thumb" />}
                        <span className="site-nav-panel__text">
                          <span>{child.label}</span>
                          {child.description && <small>{child.description}</small>}
                        </span>
                      </NavAnchor>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>
      </header>
      {menu && <MobileMenu focusSearch={menu.search} onClose={closeMenu} />}
    </>
  );
};

export default Header;
