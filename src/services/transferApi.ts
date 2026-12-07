import { demoTransfers } from "@/lib/demo/transfers";
import { MsApiError, msApi } from "@/lib/ms-api";
import type { CatalogResult, UiTransfer } from "@/lib/types";

function normalizeTransfer(raw: unknown): UiTransfer {
  const r = (raw ?? {}) as Record<string, unknown>;
  const images = Array.isArray(r.images)
    ? r.images.map(String)
    : Array.isArray(r.gallery)
      ? r.gallery.map(String)
      : undefined;

  return {
    id: Number(r.id),
    title: String(r.title ?? r.name ?? "Transfert"),
    category: r.category ? String(r.category) : r.type ? String(r.type) : undefined,
    priceFrom: Number(r.price_from ?? r.price ?? 0),
    currency: String(r.currency ?? "XOF"),
    imageUrl: String(r.image_url ?? r.image ?? r.thumbnail ?? images?.[0] ?? "") || undefined,
    gallery: images,
    vehicleType: r.vehicle_type ? String(r.vehicle_type) : undefined,
    description: r.description ? String(r.description) : undefined,
    maxPassengers:
      r.max_passengers != null
        ? Number(r.max_passengers)
        : r.passengers != null
          ? Number(r.passengers)
          : undefined,
  };
}

export async function listTransfers(
  page = 1
): Promise<CatalogResult<UiTransfer>> {
  try {
    const data = await msApi.transfers(page);
    const items = (Array.isArray(data) ? data : []).map(normalizeTransfer);
    if (items.length === 0) return { items: demoTransfers, isDemo: true };
    return { items, isDemo: false };
  } catch {
    return { items: demoTransfers, isDemo: true };
  }
}

export async function getTransfer(
  id: number
): Promise<{ item: UiTransfer; isDemo: boolean }> {
  const demo = demoTransfers.find((t) => t.id === id);
  try {
    const data = await msApi.transfer(id);
    return { item: normalizeTransfer(data), isDemo: false };
  } catch {
    if (demo) return { item: demo, isDemo: true };
    throw new MsApiError("ms_not_found", "Transfert introuvable", 404);
  }
}
