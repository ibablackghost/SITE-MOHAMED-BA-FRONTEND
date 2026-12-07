import { demoVillas } from "@/lib/demo/villas";
import { MsApiError, msApi } from "@/lib/ms-api";
import type { CatalogResult, UiVilla } from "@/lib/types";

function normalizeVilla(raw: unknown): UiVilla {
  const r = (raw ?? {}) as Record<string, unknown>;
  const images = Array.isArray(r.images)
    ? r.images.map(String)
    : Array.isArray(r.gallery)
      ? r.gallery.map(String)
      : undefined;
  const amenities = Array.isArray(r.amenities)
    ? r.amenities.map(String)
    : undefined;

  return {
    id: Number(r.id),
    title: String(r.title ?? r.name ?? "Villa"),
    location: r.location ? String(r.location) : r.city ? String(r.city) : undefined,
    bedrooms: r.bedrooms != null ? Number(r.bedrooms) : undefined,
    capacity: r.capacity != null ? Number(r.capacity) : r.guests != null ? Number(r.guests) : undefined,
    pricePerNight: Number(r.price_per_night ?? r.price ?? r.nightly_rate ?? 0),
    currency: String(r.currency ?? "XOF"),
    imageUrl: String(r.image_url ?? r.image ?? r.thumbnail ?? images?.[0] ?? "") || undefined,
    gallery: images,
    amenities,
    description: r.description ? String(r.description) : undefined,
  };
}

export async function listVillas(page = 1): Promise<CatalogResult<UiVilla>> {
  try {
    const data = await msApi.villas(page);
    const items = (Array.isArray(data) ? data : []).map(normalizeVilla);
    if (items.length === 0) return { items: demoVillas, isDemo: true };
    return { items, isDemo: false };
  } catch {
    return { items: demoVillas, isDemo: true };
  }
}

export async function getVilla(
  id: number
): Promise<{ item: UiVilla; isDemo: boolean }> {
  const demo = demoVillas.find((v) => v.id === id);
  try {
    const data = await msApi.villa(id);
    return { item: normalizeVilla(data), isDemo: false };
  } catch {
    if (demo) return { item: demo, isDemo: true };
    throw new MsApiError("ms_not_found", "Villa introuvable", 404);
  }
}
