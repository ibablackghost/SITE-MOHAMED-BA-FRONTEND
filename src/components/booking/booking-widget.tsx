"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isAuthenticated, loginPathWithNext } from "@/lib/auth";
import { formatXof } from "@/lib/currency";
import { MsApiError } from "@/lib/ms-api";
import type { ServiceType } from "@/lib/types";
import {
  checkAvailability,
  createBooking,
  previewPrice,
} from "@/services/bookingApi";

type Props = {
  serviceType: ServiceType;
  resourceId: number;
  isDemo?: boolean;
};

function toApiDateTime(localValue: string): string {
  if (!localValue) return "";
  // datetime-local → YYYY-MM-DD HH:mm:ss
  const [date, time] = localValue.split("T");
  if (!date) return "";
  const hhmm = time ? `${time}:00`.slice(0, 8) : "12:00:00";
  return `${date} ${hhmm}`;
}

export function BookingWidget({ serviceType, resourceId, isDemo }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [notes, setNotes] = useState("");
  const [available, setAvailable] = useState<boolean | null>(null);
  const [price, setPrice] = useState<number | null>(null);
  const [currency, setCurrency] = useState("XOF");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onCheckAvailability() {
    setError("");
    setAvailable(null);
    setPrice(null);
    const from = toApiDateTime(start);
    const to = toApiDateTime(end || start);
    if (!from || !to) {
      setError("Veuillez indiquer les dates.");
      return;
    }
    if (isDemo) {
      setError(
        "Cette fiche utilise des données de démonstration. La réservation réelle nécessite une ressource API."
      );
      return;
    }
    setLoading(true);
    try {
      const res = await checkAvailability({
        type: serviceType,
        id: resourceId,
        from,
        to,
        timezone: process.env.NEXT_PUBLIC_MS_TIMEZONE || "Africa/Dakar",
      });
      setAvailable(Boolean(res.available));
      if (res.available) {
        const preview = await previewPrice({
          service_type: serviceType,
          resource_id: resourceId,
          start_at: from,
          end_at: to,
          timezone: process.env.NEXT_PUBLIC_MS_TIMEZONE || "Africa/Dakar",
          notes: notes || undefined,
        });
        const total = Number(preview.total ?? 0);
        setPrice(Number.isFinite(total) ? total : null);
        if (preview.currency) setCurrency(String(preview.currency));
      }
    } catch (err) {
      setError(err instanceof MsApiError ? err.message : "Vérification impossible");
    } finally {
      setLoading(false);
    }
  }

  async function onBook() {
    setError("");
    if (!isAuthenticated()) {
      router.push(loginPathWithNext(pathname));
      return;
    }
    if (isDemo) {
      setError("Réservation impossible sur une fiche de démonstration.");
      return;
    }
    const from = toApiDateTime(start);
    const to = toApiDateTime(end || start);
    if (!from || !to || available !== true) {
      setError("Vérifiez d'abord la disponibilité.");
      return;
    }
    setLoading(true);
    try {
      const booking = await createBooking({
        service_type: serviceType,
        resource_id: resourceId,
        start_at: from,
        end_at: to,
        timezone: process.env.NEXT_PUBLIC_MS_TIMEZONE || "Africa/Dakar",
        notes: notes || undefined,
      });
      if (!booking?.id) {
        setError("La réservation n'a pas été confirmée par le serveur.");
        return;
      }
      router.push(`/mes-reservations/${booking.id}?confirmed=1`);
    } catch (err) {
      setError(err instanceof MsApiError ? err.message : "Réservation échouée");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[var(--ela-border)] bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-[var(--ela-black)]">Réserver</h2>
      <p className="mt-1 text-sm text-[var(--ela-muted)]">
        Disponibilité et prix via l&apos;API Multiservice.
      </p>

      <div className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="start">Début</Label>
          <Input
            id="start"
            type="datetime-local"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="end">Fin</Label>
          <Input
            id="end"
            type="datetime-local"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="notes">Notes</Label>
          <Input
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ex. aéroport, siège bébé…"
          />
        </div>

        {available === true && (
          <p className="text-sm text-emerald-700">Disponible</p>
        )}
        {available === false && (
          <p className="text-sm text-red-700">Indisponible sur ces dates</p>
        )}
        {price != null && (
          <p className="text-lg font-medium">
            {currency === "XOF" ? formatXof(price) : `${price} ${currency}`}
          </p>
        )}

        <p className="text-xs text-[var(--ela-muted)]">
          Paiement à confirmer — bientôt disponible.
        </p>

        {error ? <p className="text-sm text-red-700">{error}</p> : null}

        <div className="flex flex-col gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={onCheckAvailability}
          >
            Vérifier la disponibilité
          </Button>
          <Button
            type="button"
            variant="champagne"
            disabled={loading || available !== true}
            onClick={onBook}
          >
            Confirmer la réservation
          </Button>
        </div>
      </div>
    </div>
  );
}
