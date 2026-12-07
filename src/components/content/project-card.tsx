import Link from "next/link";
import type { UiProject } from "@/lib/types";

export function ProjectCard({ project }: { project: UiProject }) {
  return (
    <article className="group">
      <Link href={`/projets/${project.slug}`} className="block">
        <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--ela-soft)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.coverUrl}
            alt=""
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.services.map((service) => (
            <span
              key={service}
              className="text-xs font-semibold uppercase tracking-wider text-[var(--ela-gold)]"
            >
              {service}
            </span>
          ))}
        </div>
        <h2 className="mt-2 text-xl font-semibold text-[var(--ela-black)] transition group-hover:text-[var(--ela-gold)]">
          {project.title}
        </h2>
        <p className="mt-2 text-sm text-[var(--ela-muted)]">
          {project.clientType} · {project.location}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ela-muted)]">
          {project.summary}
        </p>
      </Link>
    </article>
  );
}
