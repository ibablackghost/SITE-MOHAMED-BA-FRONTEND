"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isAuthenticated, loginPathWithNext } from "@/lib/auth";

export function AccountGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace(loginPathWithNext(pathname));
      return;
    }
    setReady(true);
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 py-16">
        <div className="relative h-11 w-11">
          <div className="absolute inset-0 rounded-full border-2 border-[var(--ela-border)]" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[var(--ela-gold)]" />
        </div>
        <p className="text-sm text-[var(--ela-muted)]">Vérification de la session…</p>
      </div>
    );
  }

  return <>{children}</>;
}
