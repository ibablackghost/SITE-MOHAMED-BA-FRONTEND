"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { formatXof } from "@/lib/currency";
import { loginPathWithNext } from "@/lib/auth";
import { MsApiError } from "@/lib/ms-api";
import { getBooking } from "@/services/bookingApi";

function BookingDetailInner() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const confirmed = searchParams.get("confirmed") === "1";
  const [booking, setBooking] = useState<Awaited<ReturnType<typeof getBooking>> | null>(
    null
  );
  const [error, setError] = useState("");

  useEffect(() => {
    const id = Number(params.id);
    if (!Number.isFinite(id)) {
      setError("Identifiant invalide");
      return;
    }
    getBooking(id)
      .then(setBooking)
      .catch((err) => {
        if (err instanceof MsApiError && err.status === 401) {
          router.replace(loginPathWithNext(`/mes-reservations/${params.id}`));
          return;
        }
        setError(err instanceof MsApiError ? err.message : "Chargement impossible");
      });
  }, [params.id, router]);

  if (error) {
    return (
      <div>
        <p className="text-sm text-red-700">{error}</p>
        <Link href="/mes-reservations" className="mt-4 inline-block text-sm underline">
          Retour
        </Link>
      </div>
    );
  }

  if (!booking) {
    return <p className="text-sm text-[var(--ela-muted)]">Chargement…</p>;
  }

  return (
    <div>
      {confirmed ? (
        <div className="mb-6 border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          Réservation enregistrée. Votre demande a bien été validée par nos services.
        </div>
      ) : null}
      <h1 className="font-serif text-3xl">Réservation #{booking.id}</h1>
      <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-[var(--ela-muted)]">Service</dt>
          <dd className="mt-1 font-medium">{String(booking.service_type ?? "—")}</dd>
        </div>
        <div>
          <dt className="text-[var(--ela-muted)]">Statut</dt>
          <dd className="mt-1 font-medium">{String(booking.status ?? "—")}</dd>
        </div>
        <div>
          <dt className="text-[var(--ela-muted)]">Début</dt>
          <dd className="mt-1">{String(booking.start_at ?? "—")}</dd>
        </div>
        <div>
          <dt className="text-[var(--ela-muted)]">Fin</dt>
          <dd className="mt-1">{String(booking.end_at ?? "—")}</dd>
        </div>
        <div>
          <dt className="text-[var(--ela-muted)]">Total</dt>
          <dd className="mt-1">
            {booking.total != null ? formatXof(booking.total as string | number) : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-[var(--ela-muted)]">Paiement</dt>
          <dd className="mt-1">Paiement à confirmer — bientôt disponible</dd>
        </div>
      </dl>
      {booking.notes ? (
        <p className="mt-6 text-sm text-[var(--ela-muted)]">Notes : {String(booking.notes)}</p>
      ) : null}
      <Link
        href="/mes-reservations"
        className="mt-8 inline-block text-sm underline-offset-4 hover:underline"
      >
        ← Toutes mes réservations
      </Link>
    </div>
  );
}

export default function MesReservationDetailPage() {
  return (
    <Suspense fallback={<p className="text-sm text-[var(--ela-muted)]">Chargement…</p>}>
      <BookingDetailInner />
    </Suspense>
  );
}
