type Props = {
  youtubeId: string;
  caption?: string;
  className?: string;
};

export function VideoEmbed({ youtubeId, caption, className }: Props) {
  return (
    <figure className={className}>
      <div className="relative aspect-video overflow-hidden bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
          title={caption || "Vidéo"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-sm text-[var(--ela-muted)]">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
