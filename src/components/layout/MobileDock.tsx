import { useEffect } from "react";
import { Phone } from "lucide-react";
import { whatsappHref } from "@/data/home";
import { PHONE_TEL } from "@/data/pages/company";
import WhatsAppIcon from "./WhatsAppIcon";

export const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Hexamedical.";

/** Barra fixa de contato do celular; o body ganha espaço para ela não cobrir o fim da página. */
const MobileDock = () => {
  useEffect(() => {
    document.body.classList.add("has-dock");
    return () => document.body.classList.remove("has-dock");
  }, []);

  return (
    <nav className="mobile-dock" aria-label="Atalhos de contato">
      <a className="mobile-dock__btn mobile-dock__btn--wa" href={whatsappHref(WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon /> WhatsApp
      </a>
      <a className="mobile-dock__btn" href={PHONE_TEL}>
        <Phone aria-hidden="true" /> Ligar
      </a>
    </nav>
  );
};

export default MobileDock;
