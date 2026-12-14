const TESTIMONIALS = [
  {
    quote:
      "Prise en charge impeccable dès l'aéroport. Villa, chauffeur, dîner — tout était anticipé.",
    author: "Camille R.",
    place: "Diamniadio → Dakar",
  },
  {
    quote:
      "ELA a orchestré notre mariage privé avec une élégance rare. Discrétion et excellence.",
    author: "Awa & Moussa",
    place: "Dakar",
  },
  {
    quote:
      "Niveau conciergerie internationale, avec une vraie connaissance du terrain sénégalais.",
    author: "James L.",
    place: "Londres → Saly",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[var(--ela-soft)] py-16 sm:py-20">
      <div className="container-ela">
        <h2 className="text-2xl font-semibold text-[var(--ela-black)] sm:text-3xl">
          Ce que disent nos clients
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.author}
              className="rounded-2xl bg-white p-6 shadow-sm sm:p-7"
            >
              <p className="text-[15px] leading-relaxed text-[var(--ela-black)]">
                “{t.quote}”
              </p>
              <footer className="mt-6 text-sm">
                <p className="font-semibold text-[var(--ela-black)]">{t.author}</p>
                <p className="text-[var(--ela-muted)]">{t.place}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
