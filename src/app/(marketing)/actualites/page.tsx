import Link from "next/link";
import { SafeImg } from "@/components/shared/safe-image";
import { listNews } from "@/services/contentApi";

export const metadata = {
  title: "Actualités",
  description:
    "Journal ELA : flotte, villas, événements corporate et conseils séjour au Sénégal.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ActualitesPage() {
  const { items, categories: newsCategories } = await listNews();
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));
  const lead = sorted[0];
  const secondary = sorted.slice(1, 3);
  const rest = sorted.slice(3);
  const latest = sorted.slice(0, 6);

  return (
    <div className="bg-white">
      {/* Masthead */}
      <div className="border-b border-[var(--ela-black)]">
        <div className="container-ela py-8 text-center sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ela-gold)]">
            Journal ELA
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Actualités
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--ela-muted)] sm:text-base">
            Reportages, coulisses et guides — la rédaction de la conciergerie.
          </p>
        </div>
        <div className="container-ela flex gap-1 overflow-x-auto border-t border-[var(--ela-border)] pb-0 pt-0">
          {newsCategories.map((cat) => (
            <span
              key={cat}
              className="shrink-0 border-b-2 border-transparent px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--ela-muted)] first:border-[var(--ela-black)] first:text-[var(--ela-black)]"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="container-ela py-10 lg:py-14">
        {/* Top story grid — BBC-like */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <article className="lg:col-span-7">
            <Link href={`/actualites/${lead.slug}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--ela-soft)]">
                <SafeImg
                  src={lead.imageUrl}
                  alt=""
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                {lead.leadVideoYoutubeId ? (
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-sm bg-[var(--ela-black)] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                    <span className="inline-block h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white" />
                    Vidéo
                  </span>
                ) : null}
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-[#bb1919]">
                {lead.category}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight group-hover:underline sm:text-4xl">
                {lead.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ela-muted)]">
                {lead.excerpt}
              </p>
              <p className="mt-3 text-xs text-[var(--ela-muted)]">
                {formatDate(lead.date)} · {lead.readMinutes} min de lecture
              </p>
            </Link>
          </article>

          <div className="flex flex-col gap-8 lg:col-span-5">
            {secondary.map((article) => (
              <article key={article.slug} className="border-b border-[var(--ela-border)] pb-8 last:border-0 last:pb-0">
                <Link href={`/actualites/${article.slug}`} className="group grid gap-4 sm:grid-cols-[1fr_140px] lg:grid-cols-1 xl:grid-cols-[1fr_150px]">
                  <div className="order-2 sm:order-1 lg:order-2 xl:order-1">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#bb1919]">
                      {article.category}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold leading-snug tracking-tight group-hover:underline sm:text-2xl">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--ela-muted)]">
                      {article.excerpt}
                    </p>
                    <p className="mt-2 text-xs text-[var(--ela-muted)]">
                      {formatDate(article.date)}
                    </p>
                  </div>
                  <div className="order-1 aspect-[16/10] overflow-hidden bg-[var(--ela-soft)] sm:order-2 lg:order-1 xl:order-2 xl:aspect-square">
                    <SafeImg
                      src={article.imageUrl}
                      alt=""
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-12 border-t border-[var(--ela-black)] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="border-b border-[var(--ela-border)] pb-3 font-serif text-2xl font-semibold">
              Plus d&apos;articles
            </h2>
            <div className="mt-8 space-y-8">
              {rest.map((article) => (
                <article
                  key={article.slug}
                  className="grid gap-5 border-b border-[var(--ela-border)] pb-8 sm:grid-cols-[220px_1fr]"
                >
                  <Link
                    href={`/actualites/${article.slug}`}
                    className="aspect-[16/10] overflow-hidden bg-[var(--ela-soft)] sm:aspect-[4/3]"
                  >
                    <SafeImg
                      src={article.imageUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#bb1919]">
                      {article.category}
                    </p>
                    <h3 className="mt-2">
                      <Link
                        href={`/actualites/${article.slug}`}
                        className="font-serif text-xl font-semibold leading-snug hover:underline sm:text-2xl"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ela-muted)]">
                      {article.excerpt}
                    </p>
                    <p className="mt-3 text-xs text-[var(--ela-muted)]">
                      {article.author} · {formatDate(article.date)} ·{" "}
                      {article.readMinutes} min
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 border border-[var(--ela-border)] bg-[var(--ela-soft)] p-6">
              <h2 className="border-b border-[var(--ela-black)] pb-3 font-serif text-xl font-semibold">
                À la une
              </h2>
              <ol className="mt-4 space-y-4">
                {latest.map((article, i) => (
                  <li key={article.slug} className="flex gap-4">
                    <span className="font-serif text-2xl font-semibold text-[var(--ela-gold)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#bb1919]">
                        {article.category}
                      </p>
                      <Link
                        href={`/actualites/${article.slug}`}
                        className="mt-1 block text-sm font-semibold leading-snug hover:underline"
                      >
                        {article.title}
                      </Link>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
