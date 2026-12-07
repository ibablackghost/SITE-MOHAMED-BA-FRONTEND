import { demoCars } from "@/lib/demo/cars";
import { MsApiError, msApi } from "@/lib/ms-api";
import type { CatalogResult, UiCar } from "@/lib/types";

function normalizeCar(raw: unknown): UiCar {
  const r = (raw ?? {}) as Record<string, unknown>;
  const images = Array.isArray(r.images)
    ? r.images.map(String)
    : Array.isArray(r.gallery)
      ? r.gallery.map(String)
      : undefined;

  return {
    id: Number(r.id),
    title: String(r.title ?? r.name ?? "Véhicule"),
    brand: r.brand ? String(r.brand) : undefined,
    category: r.category ? String(r.category) : undefined,
    transmission: r.transmission ? String(r.transmission) : undefined,
    pricePerDay: Number(r.price_per_day ?? r.price ?? r.daily_rate ?? 0),
    currency: String(r.currency ?? "XOF"),
    imageUrl: String(
      r.image_url ?? r.image ?? r.thumbnail ?? images?.[0] ?? ""
    ) || undefined,
    gallery: images,
    withDriverAvailable: Boolean(r.with_driver ?? r.chauffeur ?? true),
    description: r.description ? String(r.description) : undefined,
  };
}

export async function listCars(page = 1): Promise<CatalogResult<UiCar>> {
  try {
    const data = await msApi.cars(page);
    const items = (Array.isArray(data) ? data : []).map(normalizeCar);
    if (items.length === 0) return { items: demoCars, isDemo: true };
    return { items, isDemo: false };
  } catch (e) {
    if (e instanceof MsApiError || e instanceof Error) {
      return { items: demoCars, isDemo: true };
    }
    return { items: demoCars, isDemo: true };
  }
}

export async function getCar(
  id: number
): Promise<{ item: UiCar; isDemo: boolean }> {
  const demo = demoCars.find((c) => c.id === id);
  try {
    const data = await msApi.car(id);
    return { item: normalizeCar(data), isDemo: false };
  } catch {
    if (demo) return { item: demo, isDemo: true };
    throw new MsApiError("ms_not_found", "Véhicule introuvable", 404);
  }
}
