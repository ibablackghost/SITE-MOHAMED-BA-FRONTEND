import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentBlocks } from "@/components/content/content-blocks";
import { VideoEmbed } from "@/components/content/video-embed";
import { SafeImg } from "@/components/shared/safe-image";
import { Button } from "@/components/ui/button";
import { demoProjects } from "@/lib/demo/projects";
import { getProjectArticle, listProjects } from "@/services/contentApi";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return demoProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { item: project } = await getProjectArticle(slug);
  return {
    title: project ? project.title : "Projet",
    description: project?.summary,
  };
}

export default async function ProjetDetailPage({ params }: Props) {
  const { slug } = await params;
  const { item: project } = await getProjectArticle(slug);
  if (!project) notFound();

  const { items } = await listProjects();
  const related = items.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="bg-white">
      <header className="relative isolate min-h-[70vh] overflow-hidden bg-[var(--ela-black)] text-white sm:min-h-[52vh]">
        <SafeImg
          src={project.coverUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
        <div className="container-ela relative flex min-h-[70vh] flex-col justify-end pb-10 pt-24 sm:min-h-[52vh] sm:pb-12 sm:pt-28">
          <Link
            href="/projets"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70 hover:text-white"
          >
            ← Portfolio
          </Link>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-[var(--ela-gold)]">
            {project.services.join(" · ")}
            {project.year ? ` · ${project.year}` : ""}
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-[1.85rem] font-semibold leading-tight sm:text-5xl md:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            {project.summary}
          </p>
          <dl className="mt-8 flex flex-wrap gap-8 text-sm">
            <div>
              <dt className="text-white/50">Client</dt>
              <dd className="mt-1 font-medium">{project.clientType}</dd>
            </div>
            <div>
              <dt className="text-white/50">Lieu</dt>
              <dd className="mt-1 font-medium">{project.location}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="container-ela grid gap-12 py-12 lg:grid-cols-[1fr_280px] lg:py-16">
        <div>
          {project.videoYoutubeId ? (
            <VideoEmbed
              youtubeId={project.videoYoutubeId}
              caption="Film du projet"
              className="mb-12 overflow-hidden sm:rounded-xl"
            />
          ) : null}

          <article className="max-w-3xl">
            <ContentBlocks blocks={project.body} />
          </article>

          <section className="mt-14">
            <h2 className="font-serif text-2xl font-semibold">Galerie</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.gallery.map((shot) => (
                <figure key={shot.src} className="overflow-hidden bg-[var(--ela-soft)]">
                  <SafeImg
                    src={shot.src}
                    alt={shot.caption || ""}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {shot.caption ? (
                    <figcaption className="px-3 py-2 text-xs text-[var(--ela-muted)]">
                      {shot.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:pt-2">
          <div className="sticky top-24 space-y-6 rounded-2xl border border-[var(--ela-border)] bg-[var(--ela-soft)] p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ela-muted)]">
                Services mobilisés
              </p>
              <ul className="mt-3 space-y-2">
                {project.services.map((s) => (
                  <li key={s} className="text-sm font-medium">
                    — {s}
                  </li>
                ))}
              </ul>
            </div>
            <Button asChild className="w-full">
              <Link href="/evenements">Lancer un projet similaire</Link>
            </Button>
            <Button asChild variant="outlineDark" className="w-full">
              <Link href="/devis">Parler à un conseiller</Link>
            </Button>
          </div>
        </aside>
      </div>

      <section className="border-t border-[var(--ela-black)] py-14">
        <div className="container-ela">
          <h2 className="font-serif text-2xl font-semibold">Autres réalisations</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/projets/${item.slug}`} className="group">
                <div className="aspect-[4/3] overflow-hidden bg-[var(--ela-soft)]">
                  <SafeImg
                    src={item.coverUrl}
                    alt=""
                    className="h-full w-full object-cover transition md:group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-3 font-serif text-lg font-semibold group-hover:underline">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
