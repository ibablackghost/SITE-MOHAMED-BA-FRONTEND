import Link from "next/link";
import { AccountGuard } from "@/components/layout/account-guard";
import { AccountNav } from "@/components/layout/account-nav";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--ela-ivory)]">
      <header className="border-b border-[var(--ela-border)]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="text-2xl">
            ELA
          </Link>
          <Link href="/" className="text-sm text-[var(--ela-muted)] hover:text-[var(--ela-black)]">
            Retour au site
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <AccountGuard>
          <AccountNav />
          <div className="mt-8">{children}</div>
        </AccountGuard>
      </div>
    </div>
  );
}
