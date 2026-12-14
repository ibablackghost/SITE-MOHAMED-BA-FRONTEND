import Link from "next/link";
import { SafeImg } from "@/components/shared/safe-image";
import { listProjects } from "@/services/contentApi";

export const metadata = {
  title: "Projets réalisés",
  description:
    "Portfolio ELA : team buildings, mariages, transferts VIP et retreats corporate au Sénégal.",
};

export default async function ProjetsPage() {
  const { items } = await listProjects();
  const [lead, ...rest] = items;

  return (
    <div className="overflow-x-hidden bg-white">
      <div className="border-b border-[var(--ela-black)]">
        <div className="container-ela py-8 text-center sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--ela-gold)]">
            Portfolio
          </p>
          <h1 className="mt-2 font-serif text-[2rem] font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Projets réalisés
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--ela-muted)] sm:text-base">
            Études de cas — du brief à la livraison, en photos et en vidéo.
          </p>
        </div>
      </div>

      <div className="container-ela py-8 sm:py-10 lg:py-14">
        <Link href={`/projets/${lead.slug}`} className="group block">
          <div className="relative aspect-[4/5] overflow-hidden bg-[var(--ela-soft)] sm:aspect-[16/10] lg:aspect-[2.2/1] lg:min-h-[320px]">
            <SafeImg
              src={lead.coverUrl}
              alt=""
              className="h-full w-full object-cover transition duration-700 md:group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
            {lead.videoYoutubeId ? (
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-sm bg-white/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--ela-black)] sm:left-5 sm:top-5 sm:text-xs">
                <span className="inline-block h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-[var(--ela-black)]" />
                Case study vidéo
              </span>
            ) : null}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ela-gold)] sm:text-xs">
                {lead.services.join(" · ")} · {lead.year}
              </p>
              <h2 className="mt-2 max-w-3xl font-serif text-2xl font-semibold leading-snug text-white sm:text-4xl md:text-5xl">
                {lead.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-white/80 sm:mt-3 sm:text-base">
                {lead.clientType} — {lead.location}
              </p>
            </div>
          </div>
        </Link>

        <div className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">
          {rest.map((project) => (
            <article key={project.slug}>
              <Link href={`/projets/${project.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--ela-soft)]">
                  <SafeImg
                    src={project.coverUrl}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 md:group-hover:scale-105"
                  />
                  {project.videoYoutubeId ? (
                    <span className="absolute bottom-3 left-3 rounded-sm bg-[var(--ela-black)] px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                      Vidéo
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ela-gold)] sm:mt-4">
                  {project.services[0]} · {project.location}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold leading-snug group-hover:underline sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[var(--ela-muted)]">
                  {project.summary}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
