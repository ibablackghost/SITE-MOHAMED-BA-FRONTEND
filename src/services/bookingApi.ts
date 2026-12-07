import { msApi } from "@/lib/ms-api";
import type { CreateBookingPayload, ServiceType } from "@/lib/types";

export async function checkAvailability(params: {
  type: ServiceType;
  id: number;
  from: string;
  to: string;
  timezone?: string;
}) {
  return msApi.availability(params);
}

export async function previewPrice(payload: CreateBookingPayload) {
  return msApi.pricingPreview(payload);
}

export async function createBooking(payload: CreateBookingPayload) {
  return msApi.createBooking(payload);
}

export async function getBooking(id: number) {
  return msApi.booking(id);
}
