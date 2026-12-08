"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpDown, Search, SlidersHorizontal } from "lucide-react";
import {
  ListResultCard,
  type ListResultItem,
} from "@/components/catalog/list-result-card";
import { Pagination } from "@/components/catalog/pagination";
import { EmptyState } from "@/components/shared/empty-state";
import { DemoDataBadge } from "@/components/shared/demo-data-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { matchesDestination } from "@/lib/geo";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 5;

export type FilterGroup = {
  title: string;
  options: string[];
};

type Props = {
  items: ListResultItem[];
  isDemo?: boolean;
  emptyTitle: string;
  resultLabel: string;
  searchPlaceholder?: string;
  filterGroups: FilterGroup[];
  destinations?: string[];
  hidePriceSort?: boolean;
};

export function CatalogResults({
  items,
  isDemo,
  emptyTitle,
  resultLabel,
  searchPlaceholder = "Rechercher par nom…",
  filterGroups,
  destinations = [],
  hidePriceSort = false,
}: Props) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"top" | "price-asc" | "price-desc">("top");
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);

  function toggleFilter(group: string, option: string) {
    setSelected((prev) => {
      const current = prev[group] || [];
      const next = current.includes(option)
        ? current.filter((o) => o !== option)
        : [...current, option];
      return { ...prev, [group]: next };
    });
  }

  const filtered = useMemo(() => {
    let list = [...items];

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.location?.toLowerCase().includes(q) ||
          i.subtitle?.toLowerCase().includes(q) ||
          i.amenities?.some((a) => a.toLowerCase().includes(q))
      );
    }

    // Soft client filters: match if any selected amenity/tag appears in item
    // Destination uses geo-aware matching (Dakar inclut Almadies, Ngor, etc.)
    const destSelected = selected.Destination || [];
    const otherGroups = Object.entries(selected).filter(
      ([key]) => key !== "Destination"
    );
    const otherActive = otherGroups.flatMap(([, opts]) => opts);

    if (destSelected.length) {
      list = list.filter((i) => {
        const hay = [i.location, i.subtitle, i.detail, i.title]
          .filter(Boolean)
          .join(" ");
        return destSelected.some((d) => matchesDestination(hay, d));
      });
    }

    if (otherActive.length) {
      list = list.filter((i) => {
        const hay = [
          i.badge,
          i.detail,
          i.location,
          i.subtitle,
          ...(i.amenities || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return otherActive.some((opt) => hay.includes(opt.toLowerCase()));
      });
    }

    if (sort === "price-asc" || sort === "price-desc") {
      list.sort((a, b) => {
        const pa = Number(String(a.price).replace(/\D/g, "")) || 0;
        const pb = Number(String(b.price).replace(/\D/g, "")) || 0;
        return sort === "price-asc" ? pa - pb : pb - pa;
      });
    }

    return list;
  }, [items, query, selected, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  useEffect(() => {
    setPage(1);
  }, [query, selected, sort]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const FiltersPanel = (
    <aside className="space-y-7">
      <div>
        <p className="text-sm font-semibold text-[var(--ela-black)]">
          Recherche par nom
        </p>
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ela-muted)]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="pl-9"
          />
        </div>
      </div>

      {destinations.length > 0 ? (
        <div>
          <p className="text-sm font-semibold text-[var(--ela-black)]">Destination</p>
          <div className="mt-3 space-y-2">
            {destinations.map((d) => {
              const active = (selected.Destination || []).includes(d);
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => toggleFilter("Destination", d)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm transition",
                    active
                      ? "border-[var(--ela-gold)] bg-[var(--ela-gold-soft)] text-[var(--ela-black)]"
                      : "border-[var(--ela-border)] hover:border-[var(--ela-gold)]"
                  )}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {filterGroups.map((group) => (
        <div key={group.title}>
          <p className="text-sm font-semibold text-[var(--ela-black)]">{group.title}</p>
          <div className="mt-3 space-y-2">
            {group.options.map((opt) => {
              const active = (selected[group.title] || []).includes(opt);
              return (
                <label
                  key={opt}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-[var(--ela-black)]"
                >
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggleFilter(group.title, opt)}
                    className="h-4 w-4 accent-[var(--ela-gold)]"
                  />
                  {opt}
                </label>
              );
            })}
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outlineDark"
        className="w-full"
        onClick={() => {
          setSelected({});
          setQuery("");
        }}
      >
        Réinitialiser
      </Button>
    </aside>
  );

  return (
    <section className="container-ela py-10 sm:py-14">
      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="hidden lg:block">{FiltersPanel}</div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ela-border)] pb-4">
            <div className="flex items-center gap-3">
              <p className="text-sm font-medium text-[var(--ela-black)]">
                <span className="font-semibold">{filtered.length}</span> {resultLabel}
              </p>
              {isDemo ? <DemoDataBadge /> : null}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outlineDark"
                size="sm"
                className="lg:hidden"
                onClick={() => setMobileFiltersOpen((v) => !v)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filtres
              </Button>

              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  className="h-11 appearance-none rounded-lg border border-[var(--ela-border)] bg-[var(--ela-gold-soft)] py-1.5 pl-3 pr-9 text-base font-medium text-[var(--ela-black)] outline-none sm:h-9 sm:text-sm"
                >
                  <option value="top">Meilleures offres</option>
                  {!hidePriceSort ? (
                    <>
                      <option value="price-asc">Prix croissant</option>
                      <option value="price-desc">Prix décroissant</option>
                    </>
                  ) : null}
                </select>
                <ArrowUpDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ela-muted)]" />
              </div>
            </div>
          </div>

          {mobileFiltersOpen ? (
            <div className="mt-5 rounded-2xl border border-[var(--ela-border)] bg-white p-5 lg:hidden">
              {FiltersPanel}
            </div>
          ) : null}

          {filtered.length === 0 ? (
            <EmptyState title={emptyTitle} description="Modifiez vos filtres ou votre recherche." />
          ) : (
            <>
              <div className="mt-2">
                {pageItems.map((item) => (
                  <ListResultCard key={item.id} {...item} isDemo={isDemo} />
                ))}
              </div>
              <Pagination
                page={page}
                totalPages={totalPages}
                totalItems={filtered.length}
                pageSize={PAGE_SIZE}
                onChange={(next) => {
                  setPage(next);
                  window.scrollTo({ top: 380, behavior: "smooth" });
                }}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
