import { useParams } from "react-router-dom";
import PageShell from "@/components/page/PageShell";
import PageHero from "@/components/page/PageHero";
import PageSection from "@/components/page/PageSection";
import CardGrid from "@/components/page/CardGrid";
import PageContact from "@/components/page/PageContact";
import NotFound from "@/pages/NotFound";
import { formatPostDate, publishedNewestFirst, publishedPosts, type BlogPost as BlogPostData } from "@/data/blog";
import { triage } from "@/data/home";
import { postCard } from "./postCard";

/**
 * /blog/:slug: um artigo. Título é o único h1 (no hero); data, categoria e texto ficam no <article>, na coluna de leitura.
 * Bloco do texto que começa com "## " vira intertítulo (h2); os demais são parágrafos.
 * Fecha com os outros artigos e a triagem, com a mensagem do artigo na trilha de compra.
 * Slug desconhecido ou de rascunho mostra a 404 do sistema no próprio endereço.
 * `posts` existe para os testes; o site usa os publicados de src/data/blog.ts.
 */
/** Endereços http(s) no texto (como os da lista de fontes) viram links que abrem em nova aba. */
const URL_PATTERN = /(https?:\/\/[^\s)]+)/g;
const withLinks = (text: string) =>
  text.split(URL_PATTERN).map((part, index) =>
    index % 2 === 1 ? (
      <a key={part + index} href={part} target="_blank" rel="noopener noreferrer">
        {part}
      </a>
    ) : (
      part
    ),
  );

const BlogPost = ({ posts = publishedPosts }: { posts?: BlogPostData[] }) => {
  const { slug = "" } = useParams();
  const visible = publishedNewestFirst(posts);
  const post = visible.find((item) => item.slug === slug);
  if (!post) return <NotFound />;

  const others = visible.filter((item) => item.slug !== post.slug);
  const whatsappText = `Olá! Li o artigo ${post.title} e quero falar com a equipe.`;

  return (
    <PageShell title={post.title} description={post.excerpt}>
      <PageHero
        tone="light"
        title={post.title}
        lead={post.excerpt}
        crumbs={[{ label: "Início", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
        media={{ src: post.image, width: post.imageWidth, height: post.imageHeight, alt: "" }}
      />

      <section className="page-section page-section--light" aria-label="Artigo">
        <div className="page-section__inner">
          <article className="page-prose blog-article">
            <p className="blog-article__meta">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden="true"> · </span>
              <span>{post.category}</span>
            </p>
            {post.content.map((block) =>
              block.startsWith("## ") ? <h2 key={block}>{block.slice(3)}</h2> : <p key={block}>{withLinks(block)}</p>,
            )}
          </article>
        </div>
      </section>

      {others.length > 0 && (
        <PageSection id="outros-artigos" title="Outros artigos">
          <CardGrid items={others.map(postCard)} />
        </PageSection>
      )}

      <PageContact paths={triage.map((item) => (item.id === "comprar" ? { ...item, whatsappText } : item))} />
    </PageShell>
  );
};

export default BlogPost;
