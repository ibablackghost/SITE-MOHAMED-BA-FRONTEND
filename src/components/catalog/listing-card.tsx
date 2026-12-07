import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { DemoDataBadge } from "@/components/shared/demo-data-badge";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  title: string;
  meta?: string;
  price: string;
  imageUrl?: string;
  isDemo?: boolean;
  badge?: string;
  rating?: number;
  reviews?: number;
};

function badgeVariant(label: string): "default" | "gold" | "soft" {
  const key = label.toLowerCase();
  if (
    key.includes("top") ||
    key.includes("rated") ||
    key.includes("sélection") ||
    key.includes("vip")
  ) {
    return "gold";
  }
  return "default";
}

export function ListingCard({
  href,
  title,
  meta,
  price,
  imageUrl,
  isDemo,
  badge,
  rating = 4.8,
  reviews = 120,
}: Props) {
  return (
    <article className="group">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--ela-soft)] shadow-[0_8px_24px_rgba(17,17,17,0.06)]">
        <Link href={href} className="absolute inset-0 block">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              sizes="(max-width:768px) 100vw, 25vw"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 opacity-80" />
        </Link>

        <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {badge ? (
              <Badge variant={badgeVariant(badge)} className="pointer-events-auto shadow-sm">
                {badge}
              </Badge>
            ) : null}
            {isDemo ? <DemoDataBadge className="pointer-events-auto" /> : null}
          </div>

          <button
            type="button"
            aria-label="Ajouter aux favoris"
            className={cn(
              "pointer-events-auto inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
              "bg-white/95 text-[var(--ela-black)] shadow-md backdrop-blur-sm",
              "transition hover:scale-105 hover:bg-white hover:text-[var(--ela-gold)]"
            )}
          >
            <Heart className="h-[15px] w-[15px]" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      <div className="mt-3.5 space-y-1.5 px-0.5">
        <Link href={href}>
          <h3 className="text-[16px] font-semibold leading-snug text-[var(--ela-black)] transition group-hover:text-[var(--ela-gold)]">
            {title}
          </h3>
        </Link>
        {meta ? <p className="text-[13px] text-[var(--ela-muted)]">{meta}</p> : null}

        <div className="flex flex-wrap items-center gap-2 pt-1 text-[13px]">
          <span className="rating-badge shadow-sm">{rating.toFixed(1)}</span>
          <span className="font-medium text-[var(--ela-black)]">Exceptionnel</span>
          <span className="text-[var(--ela-muted)]">{reviews} avis</span>
        </div>

        <p className="pt-1 text-[13px] text-[var(--ela-muted)]">
          À partir de{" "}
          <span className="text-[15px] font-semibold text-[var(--ela-black)]">
            <span className="text-[var(--ela-gold)]">{price}</span>
          </span>
        </p>
      </div>
    </article>
  );
}
