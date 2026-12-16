import { useParams } from "react-router-dom";
import { useSite } from "@/components/layout/SiteContext";
import NotFound from "@/pages/NotFound";
import { ProductView } from "@/pages/solucoes/ProductPage";
import { vetPages, vetRmSlugs, vetTcSlugs } from "@/data/pages/vet";

/** Página de um modelo do Vet: /ressonancia-magnetica/:slug (4 sistemas) ou /tomografia/:slug (2 TurboTom). Slug de outra modalidade ou desconhecido mostra a 404. */
const VetProductPage = ({ kind }: { kind: "rm" | "tc" }) => {
  const { slug = "" } = useParams();
  const { basePath } = useSite();
  const slugs: readonly string[] = kind === "rm" ? vetRmSlugs : vetTcSlugs;
  if (!slugs.includes(slug)) return <NotFound />;
  const pages = vetPages(basePath);
  const product = pages.products[slug];
  const { family } = product;

  return (
    <ProductView
      product={product}
      crumbs={[{ label: "Início", href: pages.at("/") }, { label: family.label, href: family.href }, { label: product.name }]}
      contact={pages.contactPaths({
        title: `Quero conversar sobre o ${product.name}`,
        whatsappText: product.whatsappText,
        href: family.compare.href,
        linkLabel: family.contactLink,
      })}
    />
  );
};

export default VetProductPage;
