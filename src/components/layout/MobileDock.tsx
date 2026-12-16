import { useEffect } from "react";
import { Mail } from "lucide-react";
import { whatsappHref } from "@/data/home";
import { COMMERCIAL_EMAIL } from "@/data/pages/company";
import { useSite } from "./SiteContext";
import WhatsAppIcon from "./WhatsAppIcon";

/** Barra fixa de contato do celular; o body ganha espaço para ela não cobrir o fim da página. */
const MobileDock = () => {
  const site = useSite();
  useEffect(() => {
    document.body.classList.add("has-dock");
    return () => document.body.classList.remove("has-dock");
  }, []);

  return (
    <nav className="mobile-dock" aria-label="Atalhos de contato">
      <a className="mobile-dock__btn mobile-dock__btn--wa" href={whatsappHref(site.whatsappMessage)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon /> WhatsApp
      </a>
      <a className="mobile-dock__btn" href={`mailto:${COMMERCIAL_EMAIL}`}>
        <Mail aria-hidden="true" /> E-mail
      </a>
    </nav>
  );
};

export default MobileDock;
