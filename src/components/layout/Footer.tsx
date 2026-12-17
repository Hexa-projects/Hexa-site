import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import NavAnchor from "./NavAnchor";
import { useSite } from "./SiteContext";
import SocialLinks from "@/components/page/SocialLinks";
import { COMPANY_ADDRESS_LINE } from "@/data/companyIdentity";
import { useMobileLayout } from "@/hooks/useMobileLayout";

const Footer = () => {
  const mobile = useMobileLayout();
  const site = useSite();
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <img src="/assets/brand/hexamedical-logo.webp" alt="Hexamedical" width={240} height={62} loading="lazy" />
          <p>Tecnologia médica, implementação e suporte para serviços de diagnóstico que não podem parar.</p>
          <Link to={site.contactHref} className="site-footer__contact-link">
            Falar com um especialista <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="site-footer__nav">
          {site.footerNav.map((group) =>
            mobile ? (
              <details key={group.label} className="site-footer__group">
                <summary>{group.label}</summary>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <NavAnchor item={link}>{link.label}</NavAnchor>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <div key={group.label} className="site-footer__group">
                <h2>{group.label}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <NavAnchor item={link}>{link.label}</NavAnchor>
                    </li>
                  ))}
                </ul>
              </div>
            ),
          )}
        </div>
      </div>
      <div className="site-footer__meta">
        <div className="site-footer__details">
          <a href="mailto:comercial@hexamedical.com.br"><Mail aria-hidden="true" /> comercial@hexamedical.com.br</a>
          <span className="site-footer__address">
            <MapPin aria-hidden="true" /> {COMPANY_ADDRESS_LINE}
          </span>
          <SocialLinks className="site-footer__social" />
        </div>
        <div className="site-footer__legal">
          <p>© {new Date().getFullYear()} Hexamedical. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            {site.legalLinks.map((link) => (
              <NavAnchor key={link.href} item={link}>
                {link.label}
              </NavAnchor>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
