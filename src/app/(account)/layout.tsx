import Link from "next/link";
import { AccountGuard } from "@/components/layout/account-guard";
import { AccountNav } from "@/components/layout/account-nav";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--ela-soft)]">
      <header className="border-b border-[var(--ela-border)] bg-[var(--ela-black)] text-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ela-gold)] text-sm font-bold text-[var(--ela-black)]">
              E
            </span>
            <span className="text-lg font-semibold tracking-tight">ELA</span>
          </Link>
          <Link
            href="/"
            className="text-sm text-white/70 transition hover:text-white"
          >
            Retour au site
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <AccountGuard>
          <div className="rounded-2xl border border-[var(--ela-border)] bg-white p-6 shadow-sm sm:p-8">
            <AccountNav />
            <div className="mt-8">{children}</div>
          </div>
        </AccountGuard>
      </div>
    </div>
  );
}
