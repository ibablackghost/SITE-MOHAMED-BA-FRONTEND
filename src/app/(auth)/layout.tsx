import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--ela-black)]">
      <div className="border-b border-white/10 px-4 py-5 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2.5 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ela-gold)] text-sm font-bold text-[var(--ela-black)]">
            E
          </span>
          <span className="text-xl font-semibold tracking-tight">ELA</span>
        </Link>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 py-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(198,165,106,0.25), transparent 55%)",
          }}
        />
        <div className="relative w-full max-w-md rounded-2xl border border-[var(--ela-border)] bg-white p-8 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
          {children}
        </div>
      </div>
    </div>
  );
}
