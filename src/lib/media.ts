function fromRecord(value: Record<string, unknown>): string | undefined {
  const guid =
    value.guid && typeof value.guid === "object"
      ? (value.guid as Record<string, unknown>).rendered
      : undefined;
  const sizes =
    value.sizes && typeof value.sizes === "object"
      ? (value.sizes as Record<string, unknown>)
      : undefined;
  const candidates = [value.url, value.source_url, value.image_url, value.src, guid, sizes?.full, sizes?.large];

  for (const candidate of candidates) {
    const url = mediaUrl(candidate);
    if (url) return url;
  }
  return undefined;
}

/** URL directe ou média WordPress téléversé ({ source_url, url, guid… }). */
export function mediaUrl(value: unknown): string | undefined {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed || undefined;
  }
  if (!value || typeof value !== "object") return undefined;
  return fromRecord(value as Record<string, unknown>);
}

export function mediaList(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const urls = value.map(mediaUrl).filter((url): url is string => Boolean(url));
  return urls.length ? urls : undefined;
}
