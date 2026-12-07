import { SafeImg } from "@/components/shared/safe-image";
import type { ContentBlock } from "@/lib/types";

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p
                key={i}
                className="text-lg leading-8 text-[var(--ela-black)]/90 sm:text-[1.125rem] sm:leading-8"
              >
                {block.text}
              </p>
            );
          case "heading":
            return (
              <h2
                key={i}
                className="pt-2 font-serif text-2xl font-semibold tracking-tight text-[var(--ela-black)] sm:text-3xl"
              >
                {block.text}
              </h2>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="border-l-4 border-[var(--ela-gold)] bg-[var(--ela-soft)] px-6 py-5"
              >
                <p className="font-serif text-xl leading-relaxed text-[var(--ela-black)] sm:text-2xl">
                  “{block.text}”
                </p>
                {block.attribution ? (
                  <footer className="mt-3 text-sm font-medium uppercase tracking-wider text-[var(--ela-muted)]">
                    — {block.attribution}
                  </footer>
                ) : null}
              </blockquote>
            );
          case "image":
            return (
              <figure key={i} className="-mx-4 sm:mx-0">
                <SafeImg
                  src={block.src}
                  alt={block.caption || ""}
                  className="w-full rounded-none object-cover sm:rounded-xl"
                />
                {(block.caption || block.credit) && (
                  <figcaption className="mt-3 px-4 text-sm leading-relaxed text-[var(--ela-muted)] sm:px-0">
                    {block.caption}
                    {block.credit ? (
                      <span className="text-[var(--ela-muted)]/80">
                        {" "}
                        · {block.credit}
                      </span>
                    ) : null}
                  </figcaption>
                )}
              </figure>
            );
          case "video":
            return (
              <figure key={i} className="-mx-4 sm:mx-0">
                <div className="relative aspect-video overflow-hidden bg-black sm:rounded-xl">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${block.youtubeId}`}
                    title={block.caption || "Vidéo"}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
                {block.caption ? (
                  <figcaption className="mt-3 px-4 text-sm text-[var(--ela-muted)] sm:px-0">
                    {block.caption}
                  </figcaption>
                ) : null}
              </figure>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
