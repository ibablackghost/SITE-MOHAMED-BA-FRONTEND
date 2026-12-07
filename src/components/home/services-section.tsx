import Image from "next/image";
import Link from "next/link";

const SERVICES = [
  {
    title: "Voitures",
    href: "/voitures",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80",
    text: "Berlines & SUV premium",
  },
  {
    title: "Villas",
    href: "/villas",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    text: "Résidences d'exception",
  },
  {
    title: "Événements",
    href: "/evenements",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
    text: "Mariages & soirées privées",
  },
  {
    title: "Transferts",
    href: "/transferts",
    image:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80",
    text: "Aéroport & chauffeur privé",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-[var(--ela-soft)] py-16 sm:py-20">
      <div className="container-ela">
        <h2 className="text-2xl font-semibold text-[var(--ela-black)] sm:text-3xl">
          Nos catégories
        </h2>
        <p className="mt-2 text-[var(--ela-muted)]">
          Tout ce qu&apos;il faut pour un séjour fluide, en un seul endroit.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width:1024px) 50vw, 25vw"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-[var(--ela-black)] group-hover:text-[var(--ela-gold)]">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--ela-muted)]">{s.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
