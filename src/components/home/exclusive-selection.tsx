import Link from "next/link";
import { ListingCard } from "@/components/catalog/listing-card";
import { DemoDataBadge } from "@/components/shared/demo-data-badge";
import { formatXof } from "@/lib/currency";
import { listCars } from "@/services/carApi";
import { listVillas } from "@/services/villaApi";

export async function ExclusiveSelection() {
  const [cars, villas] = await Promise.all([listCars(), listVillas()]);
  const isDemo = cars.isDemo || villas.isDemo;
  const picks = [
    ...cars.items.slice(0, 2).map((c, i) => ({
      href: `/voitures/${c.id}`,
      title: c.title,
      meta: c.brand ?? c.category,
      price: `${formatXof(c.pricePerDay)} / jour`,
      imageUrl: c.imageUrl,
      badge: i === 0 ? "Best seller" : "Top rated",
      rating: 4.8 - i * 0.1,
      reviews: 210 - i * 40,
    })),
    ...villas.items.slice(0, 2).map((v, i) => ({
      href: `/villas/${v.id}`,
      title: v.title,
      meta: v.location,
      price: `${formatXof(v.pricePerNight)} / nuit`,
      imageUrl: v.imageUrl,
      badge: i === 0 ? "Petit-déj. inclus" : "Sélection ELA",
      rating: 4.9 - i * 0.1,
      reviews: 180 - i * 30,
    })),
  ];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-ela">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--ela-black)] sm:text-3xl">
              Sélection exclusive
            </h2>
            <p className="mt-2 text-[var(--ela-muted)]">
              Nos meilleures offres du moment.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {isDemo ? <DemoDataBadge /> : null}
            <Link
              href="/voitures"
              className="text-sm font-medium text-[var(--ela-gold)] hover:underline"
            >
              Voir tout
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((p) => (
            <ListingCard key={p.href} {...p} isDemo={isDemo} />
          ))}
        </div>
      </div>
    </section>
  );
}
