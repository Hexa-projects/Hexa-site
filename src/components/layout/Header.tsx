import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { whatsappHref } from "@/data/home";
import { useMobileLayout } from "@/hooks/useMobileLayout";
import { OPEN_MENU_EVENT, openMobileMenu, type OpenMenuDetail } from "@/lib/mobileMenu";
import MobileMenu from "./MobileMenu";
import { WHATSAPP_MESSAGE } from "./MobileDock";
import WhatsAppIcon from "./WhatsAppIcon";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const mobile = useMobileLayout();
  const [menu, setMenu] = useState<{ search: boolean } | null>(null);
  const closeMenu = useCallback(() => setMenu(null), []);
  const location = useLocation();
  // Na home o cabeçalho flutua transparente sobre a abertura clara e ganha fundo ao rolar.
  const overlay = location.pathname === "/";
  // A home já tem a seção de contato: o CTA desliza até ela em vez de trocar de página.
  const contactHref = overlay ? "/#contato" : "/contato";

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  // A home (e o botão "Buscar") pedem a abertura do menu pelo evento.
  useEffect(() => {
    if (!mobile) {
      setMenu(null);
      return;
    }
    const onOpen = (event: Event) => setMenu({ search: Boolean((event as CustomEvent<OpenMenuDetail>).detail?.search) });
    window.addEventListener(OPEN_MENU_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_MENU_EVENT, onOpen);
  }, [mobile]);

  // Some ao rolar para baixo e volta ao subir; nunca some com o menu aberto ou com foco dentro.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const focusInside = header.current?.contains(document.activeElement) ?? false;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 6) return;
      setHidden(!mobile && y > last && y > 160 && !mobileOpen && !focusInside);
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
  }, [mobileOpen, mobile]);

  if (mobile) {
    return (
      <>
        <header ref={header} className={cn("site-header", "site-header--mobile", overlay && "site-header--overlay", scrolled && "is-scrolled")}>
          <div className="site-header__inner">
            <Link to="/" className="site-header__brand" aria-label="Hexamedical, página inicial">
              <img src="/assets/brand/hexamedical-logo.webp" alt="Hexamedical" width={108} height={28} className="site-header__logo" />
            </Link>
            <button type="button" className="mobile-ico" aria-label="Buscar" onClick={() => openMobileMenu({ search: true })}>
              <Search aria-hidden="true" />
            </button>
            <a
              className="mobile-ico mobile-ico--wa"
              aria-label="WhatsApp"
              href={whatsappHref(WHATSAPP_MESSAGE)}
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
    <header
      ref={header}
      className={cn("site-header", overlay && "site-header--overlay", scrolled && "is-scrolled", hidden && "is-hidden")}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="Hexamedical, página inicial">
          <img
            src="/assets/brand/hexamedical-logo.webp"
            alt="Hexamedical"
            width={176}
            height={45}
            className="site-header__logo"
          />
        </Link>

        <nav className="site-header__nav" aria-label="Navegação principal">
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
              <Link
                to={item.href}
                aria-haspopup={item.children ? "true" : undefined}
                aria-expanded={item.children ? openDropdown === item.label : undefined}
                className={cn(
                  "site-nav-link",
                  location.pathname.startsWith(item.href) && "site-nav-link--active",
                )}
              >
                {item.label === "Empresa" ? "A Hexamedical" : item.label}
                {item.children && <ChevronDown aria-hidden="true" />}
              </Link>

              {item.children && openDropdown === item.label && (
                <div className="site-nav-panel">
                  {item.children.map((child) => (
                    <Link key={child.href} to={child.href} className="site-nav-panel__link">
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <Link to={contactHref} className="site-header__cta">
          <span>Falar com especialista</span>
          <ArrowUpRight aria-hidden="true" />
        </Link>

        <button
          type="button"
          className="site-header__menu-button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-navigation" className="mobile-navigation" aria-label="Navegação móvel">
          {navigation.map((item) => (
            <div key={item.label} className="mobile-navigation__group">
              <div className="mobile-navigation__heading">
                <Link to={item.href}>{item.label === "Empresa" ? "A Hexamedical" : item.label}</Link>
                {item.children && (
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                    aria-label={`${openDropdown === item.label ? "Recolher" : "Expandir"} ${item.label}`}
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(openDropdown === item.label && "rotate-180")}
                    />
                  </button>
                )}
              </div>
              {item.children && openDropdown === item.label && (
                <div className="mobile-navigation__children">
                  {item.children.map((child) => (
                    <Link key={child.href} to={child.href}>{child.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link to={contactHref} className="mobile-navigation__cta">
            Falar com especialista <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
