import { Facebook, Instagram, Youtube } from "lucide-react";
import { COMPANY } from "@/data/companyIdentity";

const ICONS = { Instagram, YouTube: Youtube, Facebook } as const;

/** Redes sociais da Hexamedical: ícone do lucide com o nome da rede como texto acessível (visível ou só para leitores de tela). */
const SocialLinks = ({ className, showLabels = false }: { className?: string; showLabels?: boolean }) => (
  <ul className={className ?? "social-links"} aria-label="Redes sociais">
    {COMPANY.socials.map((social) => {
      const Icon = ICONS[social.label as keyof typeof ICONS];
      return (
        <li key={social.label}>
          <a href={social.href} target="_blank" rel="noopener noreferrer">
            {Icon && <Icon aria-hidden="true" />}
            <span className={showLabels ? undefined : "sr-only"}>{social.label}</span>
          </a>
        </li>
      );
    })}
  </ul>
);

export default SocialLinks;
