type Props = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
};

export function ContentHero({ eyebrow, title, description, image }: Props) {
  return (
    <section className="relative isolate min-h-[42vh] overflow-hidden bg-[var(--ela-black)] text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      <div className="container-ela relative flex min-h-[42vh] flex-col justify-end pb-12 pt-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ela-gold)]">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">{description}</p>
      </div>
    </section>
  );
}
