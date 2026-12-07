import Link from "next/link";
import { CatalogHero } from "@/components/catalog/catalog-hero";
import {
  CatalogResults,
  type FilterGroup,
} from "@/components/catalog/catalog-results";
import type { ListResultItem } from "@/components/catalog/list-result-card";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";

type Props = {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    breadcrumb: string;
    stats?: { label: string; value: string }[];
  };
  introTitle: string;
  introBody: string[];
  highlights: string[];
  items: ListResultItem[];
  isDemo?: boolean;
  emptyTitle: string;
  resultLabel: string;
  searchPlaceholder?: string;
  filterGroups: FilterGroup[];
  destinations?: string[];
  ctaTitle: string;
  ctaBody: string;
  ctaHref?: string;
  ctaLabel?: string;
  hidePriceSort?: boolean;
};

export function CatalogPage({
  hero,
  introTitle,
  introBody,
  highlights,
  items,
  isDemo,
  emptyTitle,
  resultLabel,
  searchPlaceholder,
  filterGroups,
  destinations,
  ctaTitle,
  ctaBody,
  ctaHref = "/devis",
  ctaLabel = "Parler à un conseiller",
  hidePriceSort = false,
}: Props) {
  return (
    <div className="bg-white">
      <CatalogHero {...hero} />

      <section className="border-b border-[var(--ela-border)] bg-[var(--ela-soft)]">
        <div className="container-ela grid gap-10 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:py-12">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--ela-black)] sm:text-3xl">
              {introTitle}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[var(--ela-muted)]">
              {introBody.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--ela-border)] bg-white p-6 shadow-sm sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ela-gold)]">
              Inclus avec ELA
            </p>
            <ul className="mt-4 space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm text-[var(--ela-black)]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ela-gold)]" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CatalogResults
        items={items}
        isDemo={isDemo}
        emptyTitle={emptyTitle}
        resultLabel={resultLabel}
        searchPlaceholder={searchPlaceholder}
        filterGroups={filterGroups}
        destinations={destinations}
        hidePriceSort={hidePriceSort}
      />

      <section className="bg-[var(--ela-black)] py-14 text-white sm:py-16">
        <div className="container-ela flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold sm:text-3xl">{ctaTitle}</h2>
            <p className="mt-3 text-white/75 leading-relaxed">{ctaBody}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
            <WhatsAppButton className="text-[var(--ela-gold)] hover:text-white" />
          </div>
        </div>
      </section>
    </div>
  );
}
