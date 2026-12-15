import "@/styles/mobile-chrome.css";
import { useMobileLayout } from "@/hooks/useMobileLayout";
import Header from "./Header";
import Footer from "./Footer";
import MobileDock from "./MobileDock";
import WhatsAppFab from "./WhatsAppFab";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const mobile = useMobileLayout();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
      <Footer />
      {mobile ? <MobileDock /> : <WhatsAppFab />}
    </div>
  );
};

export default Layout;
