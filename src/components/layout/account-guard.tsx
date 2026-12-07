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
      <div className="py-20 text-center text-sm text-[var(--ela-muted)]">
        Vérification de la session…
      </div>
    );
  }

  return <>{children}</>;
}
