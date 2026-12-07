import { demoEvents } from "@/lib/demo/events";
import { MsApiError, msApi } from "@/lib/ms-api";
import type { CatalogResult, UiEvent } from "@/lib/types";

function normalizeEvent(raw: unknown): UiEvent {
  const r = (raw ?? {}) as Record<string, unknown>;
  const images = Array.isArray(r.images)
    ? r.images.map(String)
    : Array.isArray(r.gallery)
      ? r.gallery.map(String)
      : undefined;
  const includes = Array.isArray(r.includes)
    ? r.includes.map(String)
    : undefined;

  return {
    id: Number(r.id),
    title: String(r.title ?? r.name ?? "Événement"),
    category: r.category ? String(r.category) : r.type ? String(r.type) : undefined,
    priceFrom: Number(r.price_from ?? r.price ?? 0) || undefined,
    currency: String(r.currency ?? "XOF"),
    imageUrl: String(r.image_url ?? r.image ?? r.thumbnail ?? images?.[0] ?? "") || undefined,
    gallery: images,
    description: r.description ? String(r.description) : undefined,
    includes,
  };
}

export async function listEvents(page = 1): Promise<CatalogResult<UiEvent>> {
  try {
    const data = await msApi.events(page);
    const items = (Array.isArray(data) ? data : []).map(normalizeEvent);
    if (items.length === 0) return { items: demoEvents, isDemo: true };
    return { items, isDemo: false };
  } catch {
    return { items: demoEvents, isDemo: true };
  }
}

export async function getEvent(
  id: number
): Promise<{ item: UiEvent; isDemo: boolean }> {
  const demo = demoEvents.find((e) => e.id === id);
  try {
    const data = await msApi.event(id);
    return { item: normalizeEvent(data), isDemo: false };
  } catch {
    if (demo) return { item: demo, isDemo: true };
    throw new MsApiError("ms_not_found", "Prestation introuvable", 404);
  }
}

export async function requestQuote(payload: Record<string, unknown>) {
  return msApi.quotes(payload);
}
