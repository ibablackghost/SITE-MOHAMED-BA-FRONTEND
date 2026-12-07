import Image from "next/image";
import Link from "next/link";

const DESTINATIONS = [
  {
    name: "Dakar",
    meta: "Villas · Voitures · Transferts",
    image:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=900&q=80",
    href: "/villas?location=Dakar",
  },
  {
    name: "Saly",
    meta: "Villas · Événements",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80",
    href: "/villas?location=Saly",
  },
  {
    name: "Almadies",
    meta: "Résidences · Chauffeurs",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80",
    href: "/villas?location=Almadies",
  },
  {
    name: "Ngor",
    meta: "Séjours · Transferts",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=80",
    href: "/villas?location=Ngor",
  },
  {
    name: "Somone",
    meta: "Villas · Week-ends",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
    href: "/villas?location=Somone",
  },
  {
    name: "Cap Skirring",
    meta: "Escapades · Villas",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
    href: "/villas?location=Cap%20Skirring",
  },
];

export function DestinationsSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-ela">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--ela-black)] sm:text-3xl">
              Destinations populaires
            </h2>
            <p className="mt-2 text-[var(--ela-muted)]">
              Ces lieux ont beaucoup à offrir — explorez notre sélection.
            </p>
          </div>
          <Link
            href="/villas"
            className="text-sm font-medium text-[var(--ela-gold)] hover:underline"
          >
            Voir toutes les destinations
          </Link>
        </div>

        <div className="mt-10 flex gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {DESTINATIONS.map((d) => (
            <Link
              key={d.name}
              href={d.href}
              className="group relative h-[360px] w-[240px] shrink-0 overflow-hidden rounded-xl sm:h-[400px] sm:w-[260px]"
            >
              <Image
                src={d.image}
                alt={d.name}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="260px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xl font-semibold">{d.name}</p>
                <p className="mt-1 text-sm text-white/80">{d.meta}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
