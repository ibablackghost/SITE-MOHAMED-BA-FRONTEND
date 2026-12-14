import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentBlocks } from "@/components/content/content-blocks";
import { VideoEmbed } from "@/components/content/video-embed";
import { SafeImg } from "@/components/shared/safe-image";
import { demoNews } from "@/lib/demo/news";
import { getNewsArticle, listNews } from "@/services/contentApi";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return demoNews.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { item: article } = await getNewsArticle(slug);
  return {
    title: article ? article.title : "Actualité",
    description: article?.excerpt,
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ActualiteDetailPage({ params }: Props) {
  const { slug } = await params;
  const { item: article } = await getNewsArticle(slug);
  if (!article) notFound();

  const { items } = await listNews();
  const related = items
    .filter((n) => n.slug !== article.slug)
    .filter((n) => n.category === article.category || n.featured)
    .slice(0, 3);

  return (
    <div className="bg-white">
      <header className="border-b border-[var(--ela-border)]">
        <div className="container-ela max-w-3xl py-10 sm:py-14">
          <Link
            href="/actualites"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ela-muted)] hover:text-[var(--ela-black)]"
          >
            ← Journal ELA
          </Link>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#bb1919]">
            {article.category}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-[3.25rem]">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--ela-muted)] sm:text-xl">
            {article.excerpt}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[var(--ela-border)] py-4 text-sm">
            <div>
              <p className="font-semibold">{article.author}</p>
              {article.authorRole ? (
                <p className="text-xs text-[var(--ela-muted)]">{article.authorRole}</p>
              ) : null}
            </div>
            <span className="hidden h-8 w-px bg-[var(--ela-border)] sm:block" />
            <p className="text-[var(--ela-muted)]">{formatDate(article.date)}</p>
            <span className="hidden h-8 w-px bg-[var(--ela-border)] sm:block" />
            <p className="text-[var(--ela-muted)]">{article.readMinutes} min de lecture</p>
          </div>
        </div>
      </header>

      <div className="container-ela max-w-4xl py-8">
        {article.leadVideoYoutubeId ? (
          <VideoEmbed
            youtubeId={article.leadVideoYoutubeId}
            caption={article.imageCaption}
            className="overflow-hidden sm:rounded-xl"
          />
        ) : (
          <figure>
            <SafeImg
              src={article.imageUrl}
              alt=""
              className="w-full object-cover sm:rounded-xl"
            />
            {article.imageCaption ? (
              <figcaption className="mt-3 text-sm text-[var(--ela-muted)]">
                {article.imageCaption}
              </figcaption>
            ) : null}
          </figure>
        )}
      </div>

      <article className="container-ela max-w-3xl pb-16 pt-4 sm:pb-24">
        <ContentBlocks blocks={article.body} />
      </article>

      {related.length > 0 ? (
        <section className="border-t border-[var(--ela-black)] bg-[var(--ela-soft)] py-14">
          <div className="container-ela">
            <h2 className="font-serif text-2xl font-semibold">À lire aussi</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/actualites/${item.slug}`} className="group">
                  <div className="aspect-[16/10] overflow-hidden bg-white">
                    <SafeImg
                      src={item.imageUrl}
                      alt=""
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-[#bb1919]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold leading-snug group-hover:underline">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
