"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavItem = { href: string; label: string };

type Props = {
  items: NavItem[];
};

export function MobileNav({ items }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "relative z-[60] inline-flex h-11 w-11 items-center justify-center rounded-full border transition duration-300",
          open
            ? "border-[var(--ela-gold)] bg-[var(--ela-gold)] text-[var(--ela-black)]"
            : "border-white/25 text-white hover:bg-white/10"
        )}
      >
        <span className="sr-only">Menu</span>
        <span className="relative block h-3.5 w-5">
          <span
            className={cn(
              "absolute left-0 top-0 h-0.5 w-5 origin-center rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.68,-0.4,0.32,1.4)]",
              open && "top-1.5 rotate-45"
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-[6px] h-0.5 w-5 rounded-full bg-current transition-all duration-200 ease-out",
              open && "scale-x-0 opacity-0"
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-[12px] h-0.5 w-5 origin-center rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.68,-0.4,0.32,1.4)]",
              open && "top-1.5 -rotate-45"
            )}
          />
        </span>
      </button>

      <div
        aria-hidden={!open}
        className={cn(
          "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[min(100%,21rem)] flex-col bg-[var(--ela-black)] text-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--ela-gold)]/15 to-transparent"
          aria-hidden
        />

        <div className="relative flex h-20 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ela-gold)] text-sm font-bold text-[var(--ela-black)]">
              E
            </span>
            <span className="text-lg font-semibold tracking-tight">ELA</span>
          </div>
          <button
            type="button"
            aria-label="Fermer"
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-white/40 hover:text-white"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path
                d="M1 1l12 12M13 1L1 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav className="relative flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-6">
          {items.map((item, index) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "group relative overflow-hidden rounded-xl px-4 py-3.5 text-lg font-medium transition",
                  open && "animate-nav-item",
                  active
                    ? "bg-white/10 text-[var(--ela-gold)]"
                    : "text-white/85 hover:bg-white/5 hover:text-white"
                )}
                style={{ animationDelay: open ? `${70 + index * 55}ms` : "0ms" }}
              >
                <span
                  className={cn(
                    "absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full bg-[var(--ela-gold)] transition-transform duration-300",
                    active ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                  )}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div
          className={cn(
            "relative border-t border-white/10 p-5 transition-all duration-500",
            open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          )}
          style={{ transitionDelay: open ? `${70 + items.length * 55}ms` : "0ms" }}
        >
          <Button asChild className="w-full" size="lg">
            <Link href="/devis" onClick={() => setOpen(false)}>
              Devenir partenaire
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
