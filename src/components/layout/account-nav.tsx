"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { clearSession } from "@/lib/auth";
import { authApi } from "@/services/authApi";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/mon-compte", label: "Profil" },
  { href: "/mes-reservations", label: "Mes demandes" },
  { href: "/mon-compte/securite", label: "Sécurité" },
];

export function AccountNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="flex flex-wrap items-center gap-2 border-b border-[var(--ela-border)] pb-4">
      {LINKS.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium transition",
            pathname === l.href ||
              (l.href !== "/mon-compte" && pathname.startsWith(`${l.href}/`))
              ? "bg-[var(--ela-gold)] text-[var(--ela-black)]"
              : "text-[var(--ela-muted)] hover:bg-[var(--ela-soft)] hover:text-[var(--ela-black)]"
          )}
        >
          {l.label}
        </Link>
      ))}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="ml-auto"
        onClick={() => {
          authApi.logout();
          clearSession();
          router.push("/connexion");
        }}
      >
        Déconnexion
      </Button>
    </nav>
  );
}
