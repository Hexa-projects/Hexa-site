import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HomeBanners from "@/components/home/HomeBanners";
import MobileUnitSpotlight from "@/components/home/MobileUnitSpotlight";
import CaseRouter from "@/components/home/CaseRouter";
import Specialties from "@/components/home/Specialties";
import HomeServices from "@/components/home/HomeServices";
import PartnerBrands from "@/components/home/PartnerBrands";
import ProofVideos from "@/components/home/ProofVideos";
import ContactTriage from "@/components/home/ContactTriage";
import CompanyFacts from "@/components/home/CompanyFacts";
import { homeMedia } from "@/data/homeMedia";
import { canonicalUrl } from "@/data/routes";
import { companyFacts, triage } from "@/data/home";
import MobileHome from "@/components/home/mobile/MobileHome";
import { useMobileLayout } from "@/hooks/useMobileLayout";
import "@/styles/home.css";

const HomeHead = () => (
  <Helmet>
    <title>Ressonância magnética, instalação e manutenção | Hexamedical</title>
    <meta
      name="description"
      content="Ressonância magnética Esaote, projeto da sala, instalação, manutenção em todo o Brasil e laboratório próprio de eletrônica. Um parceiro técnico durante toda a vida do equipamento."
    />
    <link rel="canonical" href={canonicalUrl("/")} />
  </Helmet>
);

/** Computador e tablet: carrossel de banners e as seções por especialidade, tudo na rolagem nativa. */
const DesktopHome = () => (
  <Layout>
    <HomeHead />

    <div className="home">
      <HomeBanners />
      <div className="home__light">
        <MobileUnitSpotlight />
        <CaseRouter />
        <CompanyFacts items={companyFacts} />
        <Specialties />
        <HomeServices />
        <PartnerBrands />
        <ProofVideos ceo={homeMedia.ceo} testimonials={homeMedia.testimonials} />
        <ContactTriage items={triage} />
      </div>
    </div>
  </Layout>
);

/** No celular a home é outra (mesmo carrossel, seções em lista), decidida por `useMobileLayout`. */
const Index = () => {
  const mobile = useMobileLayout();
  if (!mobile) return <DesktopHome />;
  return (
    <Layout>
      <HomeHead />
      <MobileHome />
    </Layout>
  );
};

export default Index;
