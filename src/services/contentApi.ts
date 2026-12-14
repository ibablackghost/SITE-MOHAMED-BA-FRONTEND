import { demoNews, newsCategories } from "@/lib/demo/news";
import { demoProjects } from "@/lib/demo/projects";
import { mediaUrl } from "@/lib/media";
import { MsApiError, msApi } from "@/lib/ms-api";
import type { ContentBlock, UiNews, UiProject } from "@/lib/types";

function rec(raw: unknown): Record<string, unknown> {
  return raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
}

function str(value: unknown, fallback = ""): string {
  return value == null ? fallback : String(value);
}

function strList(value: unknown): string[] {
  return Array.isArray(value) ? value.map(String).filter(Boolean) : [];
}

function categoryNames(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (typeof item === "string") return item;
      if (item && typeof item === "object") {
        const row = item as Record<string, unknown>;
        return String(row.name ?? row.slug ?? "");
      }
      return "";
    })
    .filter(Boolean);
}

function num(value: unknown): number | undefined {
  if (value == null || value === "") return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

function listOf(data: unknown): unknown[] {
  if (Array.isArray(data)) return data;
  const r = rec(data);
  if (Array.isArray(r.items)) return r.items;
  if (Array.isArray(r.posts)) return r.posts;
  if (Array.isArray(r.projects)) return r.projects;
  return [];
}

function blocks(value: unknown): ContentBlock[] {
  if (!Array.isArray(value)) return [];
  const out: ContentBlock[] = [];
  for (const raw of value) {
    const b = rec(raw);
    const type = str(b.type);
    if (type === "paragraph" || type === "heading") {
      const text = str(b.text);
      if (text) out.push({ type, text });
    } else if (type === "image") {
      const src = mediaUrl(b.src) ?? mediaUrl(b.image_url) ?? mediaUrl(b.url) ?? mediaUrl(b.image) ?? "";
      if (src) {
        out.push({
          type: "image",
          src,
          caption: str(b.caption) || undefined,
          credit: str(b.credit) || undefined,
        });
      }
    } else if (type === "video") {
      const youtubeId = str(b.youtube_id ?? b.youtubeId);
      if (youtubeId) {
        out.push({
          type: "video",
          youtubeId,
          caption: str(b.caption) || undefined,
        });
      }
    } else if (type === "quote") {
      const text = str(b.text);
      if (text) {
        out.push({
          type: "quote",
          text,
          attribution: str(b.attribution) || undefined,
        });
      }
    }
  }
  return out;
}

function normalizeNews(raw: unknown): UiNews {
  const r = rec(raw);
  return {
    slug: str(r.slug),
    title: str(r.title, "Actualité"),
    excerpt: str(r.excerpt),
    date: str(r.date ?? r.published_at),
    category: str(r.category),
    imageUrl: mediaUrl(r.image_url) ?? mediaUrl(r.image) ?? mediaUrl(r.cover_url) ?? "",
    imageCaption: str(r.image_caption) || undefined,
    author: str(r.author),
    authorRole: str(r.author_role) || undefined,
    readMinutes: num(r.read_minutes) ?? 1,
    featured: Boolean(r.featured),
    leadVideoYoutubeId: str(r.lead_video_youtube_id ?? r.youtube_id) || undefined,
    body: blocks(r.body),
  };
}

function normalizeProject(raw: unknown): UiProject {
  const r = rec(raw);
  const gallery = Array.isArray(r.gallery)
    ? r.gallery
        .map((item) => {
          const src = mediaUrl(item);
          if (!src) return null;
          const caption = str(rec(item).caption) || undefined;
          return { src, caption };
        })
        .filter((item): item is { src: string; caption?: string } => Boolean(item))
    : [];

  return {
    slug: str(r.slug),
    title: str(r.title, "Projet"),
    clientType: str(r.client_type),
    location: str(r.location),
    services: strList(r.services),
    summary: str(r.summary ?? r.excerpt),
    coverUrl: mediaUrl(r.cover_url) ?? mediaUrl(r.image_url) ?? mediaUrl(r.image) ?? "",
    coverCaption: str(r.cover_caption) || undefined,
    gallery,
    videoYoutubeId: str(r.video_youtube_id ?? r.youtube_id) || undefined,
    year: str(r.year) || undefined,
    body: blocks(r.body),
  };
}

export async function listNews(): Promise<{
  items: UiNews[];
  categories: string[];
  isDemo: boolean;
}> {
  try {
    const data = await msApi.news();
    const items = listOf(data).map(normalizeNews).filter((item) => item.slug);
    if (items.length === 0) {
      return { items: demoNews, categories: [...newsCategories], isDemo: true };
    }
    const fromApi = categoryNames(rec(data).categories);
    const categories =
      fromApi.length > 0
        ? fromApi
        : [...new Set(items.map((item) => item.category).filter(Boolean))];
    return { items, categories, isDemo: false };
  } catch {
    return { items: demoNews, categories: [...newsCategories], isDemo: true };
  }
}

export async function getNewsArticle(slug: string): Promise<{
  item: UiNews | null;
  isDemo: boolean;
}> {
  const demo = demoNews.find((item) => item.slug === slug) ?? null;
  try {
    const item = normalizeNews(await msApi.newsArticle(slug));
    if (!item.slug) return { item: demo, isDemo: true };
    return { item, isDemo: false };
  } catch (err) {
    if (err instanceof MsApiError && err.status > 0 && err.status < 500 && err.status !== 404) {
      throw err;
    }
    return { item: demo, isDemo: true };
  }
}

export async function listProjects(): Promise<{
  items: UiProject[];
  isDemo: boolean;
}> {
  try {
    const items = listOf(await msApi.projects())
      .map(normalizeProject)
      .filter((item) => item.slug);
    if (items.length === 0) return { items: demoProjects, isDemo: true };
    return { items, isDemo: false };
  } catch {
    return { items: demoProjects, isDemo: true };
  }
}

export async function getProjectArticle(slug: string): Promise<{
  item: UiProject | null;
  isDemo: boolean;
}> {
  const demo = demoProjects.find((item) => item.slug === slug) ?? null;
  try {
    const item = normalizeProject(await msApi.project(slug));
    if (!item.slug) return { item: demo, isDemo: true };
    return { item, isDemo: false };
  } catch (err) {
    if (err instanceof MsApiError && err.status > 0 && err.status < 500 && err.status !== 404) {
      throw err;
    }
    return { item: demo, isDemo: true };
  }
}
