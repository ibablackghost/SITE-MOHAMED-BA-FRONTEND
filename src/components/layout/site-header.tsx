"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/voitures", label: "Voitures" },
  { href: "/villas", label: "Villas" },
  { href: "/evenements", label: "Événements" },
  { href: "/transferts", label: "Transferts" },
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
      <div className="container-ela flex h-[80px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ela-gold)] text-sm font-bold text-[var(--ela-black)]">
            E
          </span>
          <span className="text-xl font-semibold tracking-tight">ELA</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative pb-1 text-[15px] font-medium text-white/85 transition hover:text-white",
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
            <button type="button" disabled className="cursor-not-allowed opacity-50" title="Bientôt">
              EN
            </button>
          </div>

          <Button asChild variant="solidLight" size="sm" className="hidden md:inline-flex">
            <Link href="/devis">Devenir partenaire</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <Link href="/connexion">Connexion / Inscription</Link>
          </Button>

          <Link
            href="/mon-compte"
            aria-label="Compte"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white hover:bg-white/10"
          >
            <UserRound className="h-5 w-5" />
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10 lg:hidden"
                aria-label="Menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white">
              <SheetHeader>
                <SheetTitle className="text-[var(--ela-black)]">ELA Conciergerie</SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-4">
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-lg font-medium text-[var(--ela-black)]"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link href="/connexion" className="text-lg text-[var(--ela-muted)]">
                  Connexion
                </Link>
                <Button asChild className="mt-2">
                  <Link href="/#reserver">Réserver</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
