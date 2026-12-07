import Link from "next/link";
import { SafeImage } from "@/components/shared/safe-image";

type Stat = { label: string; value: string };

type Props = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  breadcrumb: string;
  stats?: Stat[];
};

export function CatalogHero({
  title,
  subtitle,
  description,
  image,
  breadcrumb,
  stats = [],
}: Props) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative min-h-[420px] sm:min-h-[480px] lg:min-h-[520px]">
        <SafeImage
          src={image}
          alt={title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(17,17,17,0.88)_0%,rgba(17,17,17,0.55)_48%,rgba(17,17,17,0.35)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

        <div className="relative container-ela flex min-h-[420px] flex-col justify-end pb-12 pt-28 sm:min-h-[480px] sm:pb-14 lg:min-h-[520px]">
          <nav className="mb-5 text-sm text-white/70">
            <Link href="/" className="hover:text-[var(--ela-gold)]">
              Accueil
            </Link>
            <span className="mx-2 text-white/40">/</span>
            <span className="text-white">{breadcrumb}</span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ela-gold)]">
            {subtitle}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-[56px]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {description}
          </p>

          {stats.length > 0 ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm"
                >
                  <p className="text-sm font-semibold text-white">{s.value}</p>
                  <p className="text-[11px] uppercase tracking-wide text-white/65">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
