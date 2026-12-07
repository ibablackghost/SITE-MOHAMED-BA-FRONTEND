import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--ela-ivory)]">
      <div className="px-4 py-6 sm:px-8">
        <Link href="/" className="text-2xl tracking-tight">
          ELA <span className="text-sm font-sans tracking-[0.2em] text-[var(--ela-muted)]">Conciergerie</span>
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center px-4 pb-16">
        <div className="w-full max-w-md border border-[var(--ela-border)] bg-white p-8 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
