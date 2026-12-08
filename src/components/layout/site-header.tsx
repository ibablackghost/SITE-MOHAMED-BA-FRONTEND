"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/layout/mobile-nav";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/voitures", label: "Voitures" },
  { href: "/villas", label: "Villas" },
  { href: "/evenements", label: "Événements" },
  { href: "/transferts", label: "Transferts" },
  { href: "/actualites", label: "Actualités" },
  { href: "/projets", label: "Projets" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <header
      className={cn(
        "absolute inset-x-0 top-0 z-40",
        !onHome && "static bg-[var(--ela-black)]"
      )}
    >
      <div className="container-ela flex h-[72px] items-center justify-between gap-3 sm:h-[80px] sm:gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ela-gold)] text-sm font-bold text-[var(--ela-black)]">
            E
          </span>
          <span className="text-xl font-semibold tracking-tight">ELA</span>
        </Link>

        <nav className="hidden items-center gap-4 xl:gap-5 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative pb-1 text-sm font-medium text-white/85 transition hover:text-white",
                pathname === item.href &&
                  "text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[var(--ela-gold)]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-1 text-xs text-white/70 xl:flex">
            <span className="font-semibold text-white">FR</span>
            <span>/</span>
            <button
              type="button"
              disabled
              className="cursor-not-allowed opacity-50"
              title="Bientôt"
            >
              EN
            </button>
          </div>

          <Button
            asChild
            variant="solidLight"
            size="sm"
            className="hidden md:inline-flex"
          >
            <Link href="/devis">Devenir partenaire</Link>
          </Button>

          <MobileNav items={NAV} />
        </div>
      </div>
    </header>
  );
}
