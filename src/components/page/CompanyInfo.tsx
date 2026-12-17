import { useId } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Building2 } from "lucide-react";
import SocialLinks from "@/components/page/SocialLinks";
import { COMPANY } from "@/data/companyIdentity";
import { COMMERCIAL_EMAIL, OPENING_HOURS, contactPage } from "@/data/pages/company";
import "@/styles/site-lead.css";

const whatsapp = contactPage.channels.find((channel) => channel.label === "WhatsApp");

/**
 * "A Hexamedical": endereço, razão social e CNPJ, e-mail comercial, WhatsApp (só mensagens), horário e redes sociais.
 * Sem telefone para ligar e sem mapa (decisão de 2026-12-16 e 2026-12-17).
 */
const CompanyInfo = () => {
  const titleId = `${useId().replace(/:/g, "")}-title`;
  const { address } = COMPANY;
  return (
    <section className="company-info" aria-labelledby={titleId}>
      <h2 id={titleId}>{contactPage.companyTitle}</h2>
      <dl className="company-info__list">
        <div>
          <dt>
            <MapPin aria-hidden="true" /> Endereço
          </dt>
          <dd>
            <address>
              {address.street}
              <br />
              {address.district}, {address.city}
              <br />
              CEP {address.cep}
            </address>
          </dd>
        </div>
        <div>
          <dt>
            <Building2 aria-hidden="true" /> Empresa
          </dt>
          <dd>
            {COMPANY.legalName}
            <br />
            CNPJ {COMPANY.cnpj}
          </dd>
        </div>
        <div>
          <dt>
            <Mail aria-hidden="true" /> E-mail comercial
          </dt>
          <dd>
            <a href={`mailto:${COMMERCIAL_EMAIL}`}>{COMMERCIAL_EMAIL}</a>
          </dd>
        </div>
        {whatsapp && (
          <div>
            <dt>
              <MessageCircle aria-hidden="true" /> WhatsApp
            </dt>
            <dd>
              {whatsapp.value}
              {whatsapp.action && (
                <>
                  <br />
                  <a href={whatsapp.action.href} target="_blank" rel="noopener noreferrer">
                    Abrir conversa no WhatsApp <ArrowUpRight aria-hidden="true" />
                  </a>
                </>
              )}
            </dd>
          </div>
        )}
        <div>
          <dt>
            <Clock aria-hidden="true" /> Horário de atendimento
          </dt>
          <dd>{OPENING_HOURS}</dd>
        </div>
      </dl>
      <div className="company-info__social">
        <p>Siga a Hexamedical</p>
        <SocialLinks className="social-links social-links--labeled" showLabels />
      </div>
    </section>
  );
};

export default CompanyInfo;
