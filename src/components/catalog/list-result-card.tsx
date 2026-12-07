import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, MapPin, Star } from "lucide-react";
import { DemoDataBadge } from "@/components/shared/demo-data-badge";
import { Button } from "@/components/ui/button";

export type ListResultItem = {
  id: number | string;
  href: string;
  title: string;
  location?: string;
  subtitle?: string;
  detail?: string;
  highlight?: string;
  amenities?: string[];
  price: string;
  priceNote?: string;
  imageUrl?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  ctaLabel?: string;
};

type Props = ListResultItem & {
  isDemo?: boolean;
};

export function ListResultCard({
  href,
  title,
  location,
  subtitle,
  detail,
  highlight,
  amenities = [],
  price,
  priceNote,
  imageUrl,
  badge,
  rating = 4.8,
  reviews = 120,
  ctaLabel = "Voir disponibilité",
  isDemo,
}: Props) {
  return (
    <article className="border-b border-[var(--ela-border)] py-7 first:pt-0 last:border-b-0">
      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)_210px]">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[var(--ela-soft)] lg:aspect-auto lg:min-h-[210px]">
          <Link href={href} className="absolute inset-0 block">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={title}
                fill
                className="object-cover transition duration-500 hover:scale-[1.03]"
                sizes="(max-width:1024px) 100vw, 260px"
              />
            ) : null}
          </Link>
          {badge ? (
            <span className="absolute left-3 top-3 rounded-md bg-[var(--ela-black)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
              {badge}
            </span>
          ) : null}
          {isDemo ? (
            <div className="absolute bottom-3 left-3">
              <DemoDataBadge />
            </div>
          ) : null}
          <button
            type="button"
            aria-label="Favoris"
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[var(--ela-black)] shadow-md transition hover:text-[var(--ela-gold)]"
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>

        {/* Infos */}
        <div className="min-w-0">
          <Link href={href}>
            <h3 className="text-xl font-semibold text-[var(--ela-black)] transition hover:text-[var(--ela-gold)]">
              {title}
            </h3>
          </Link>

          {location ? (
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium text-[var(--ela-black)]">{location}</span>
              <span className="inline-flex items-center gap-0.5 text-[var(--ela-gold)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
            </div>
          ) : null}

          {subtitle ? (
            <p className="mt-1.5 flex flex-wrap items-center gap-1 text-sm text-[var(--ela-muted)]">
              <MapPin className="h-3.5 w-3.5" />
              {subtitle}
            </p>
          ) : null}

          {detail ? (
            <p className="mt-3 text-sm font-semibold text-[var(--ela-black)]">{detail}</p>
          ) : null}

          {highlight ? (
            <p className="mt-2 text-sm font-medium text-emerald-700">{highlight}</p>
          ) : null}

          {amenities.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {amenities.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-[var(--ela-border)] px-3 py-1 text-xs text-[var(--ela-black)]"
                >
                  {a}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {/* Prix + CTA */}
        <div className="flex flex-col items-stretch justify-between gap-4 lg:items-end lg:text-right">
          <div className="flex items-center gap-2 lg:justify-end">
            <span className="rating-badge">{rating.toFixed(1)}</span>
            <div className="text-left lg:text-right">
              <p className="text-sm font-semibold text-[var(--ela-black)]">Exceptionnel</p>
              <p className="text-xs text-[var(--ela-muted)]">{reviews} avis</p>
            </div>
          </div>

          <div>
            {priceNote ? (
              <p className="text-xs text-[var(--ela-muted)]">{priceNote}</p>
            ) : null}
            <p className="mt-1 text-2xl font-semibold text-[var(--ela-black)]">
              <span className="text-[var(--ela-gold)]">{price}</span>
            </p>
            <p className="mt-1 text-xs text-[var(--ela-muted)]">Taxes & options selon devis</p>
          </div>

          <Button asChild className="w-full lg:w-auto">
            <Link href={href}>
              {ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
