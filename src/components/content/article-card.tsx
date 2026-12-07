import Link from "next/link";
import type { UiNews } from "@/lib/types";

export function ArticleCard({ article }: { article: UiNews }) {
  const dateLabel = new Date(article.date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="group">
      <Link href={`/actualites/${article.slug}`} className="block">
        <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--ela-soft)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.imageUrl}
            alt=""
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[var(--ela-gold)]">
          {article.category} · {dateLabel}
        </p>
        <h2 className="mt-2 text-xl font-semibold text-[var(--ela-black)] transition group-hover:text-[var(--ela-gold)]">
          {article.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ela-muted)]">
          {article.excerpt}
        </p>
      </Link>
    </article>
  );
}
