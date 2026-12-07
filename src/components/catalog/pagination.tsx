"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onChange: (page: number) => void;
};

function getPages(page: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | "…")[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(total - 1, page + 1);

  if (start > 2) pages.push("…");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("…");
  pages.push(total);
  return pages;
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onChange,
}: Props) {
  if (totalItems === 0) return null;

  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, totalItems);
  const pages = getPages(page, Math.max(totalPages, 1));

  return (
    <div className="mt-10 space-y-5 border-t border-[var(--ela-border)] pt-8">
      <p className="text-center text-sm text-[var(--ela-muted)]">
        Affichage{" "}
        <span className="font-semibold text-[var(--ela-black)]">
          {from}–{to}
        </span>{" "}
        sur{" "}
        <span className="font-semibold text-[var(--ela-black)]">{totalItems}</span>{" "}
        résultats
      </p>

      {totalPages > 1 ? (
        <nav
          aria-label="Pagination"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          <button
            type="button"
            aria-label="Page précédente"
            disabled={page <= 1}
            onClick={() => onChange(page - 1)}
            className={cn(
              "inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition",
              page <= 1
                ? "cursor-not-allowed border-[var(--ela-border)] text-[var(--ela-muted)] opacity-40"
                : "border-[var(--ela-border)] bg-white text-[var(--ela-black)] hover:border-[var(--ela-gold)] hover:bg-[var(--ela-gold-soft)]"
            )}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Précédent</span>
          </button>

          <div className="flex items-center gap-1.5 rounded-full border border-[var(--ela-border)] bg-[var(--ela-soft)] p-1.5">
            {pages.map((p, idx) =>
              p === "…" ? (
                <span
                  key={`ellipsis-${idx}`}
                  className="inline-flex h-9 w-9 items-center justify-center text-sm text-[var(--ela-muted)]"
                >
                  …
                </span>
              ) : (
                <button
                  key={p}
                  type="button"
                  aria-current={p === page ? "page" : undefined}
                  onClick={() => onChange(p)}
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition",
                    p === page
                      ? "bg-[var(--ela-gold)] text-[var(--ela-black)] shadow-[0_4px_14px_rgba(198,165,106,0.45)]"
                      : "text-[var(--ela-black)] hover:bg-white"
                  )}
                >
                  {p}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            aria-label="Page suivante"
            disabled={page >= totalPages}
            onClick={() => onChange(page + 1)}
            className={cn(
              "inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition",
              page >= totalPages
                ? "cursor-not-allowed border-[var(--ela-border)] text-[var(--ela-muted)] opacity-40"
                : "border-[var(--ela-border)] bg-white text-[var(--ela-black)] hover:border-[var(--ela-gold)] hover:bg-[var(--ela-gold-soft)]"
            )}
          >
            <span className="hidden sm:inline">Suivant</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      ) : null}
    </div>
  );
}
