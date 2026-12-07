"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { AccountLoadingSkeleton } from "@/components/shared/loading-skeletons";
import { formatXof } from "@/lib/currency";
import { MsApiError } from "@/lib/ms-api";
import type { BookingSummary } from "@/lib/types";
import { authApi } from "@/services/authApi";

export default function MesReservationsPage() {
  const [bookings, setBookings] = useState<BookingSummary[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authApi
      .me()
      .then((me) => setBookings(me.bookings || []))
      .catch((err) =>
        setError(err instanceof MsApiError ? err.message : "Chargement impossible")
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Mes demandes</h1>
      <p className="mt-2 text-sm text-[var(--ela-muted)]">
        Suivi des demandes envoyées depuis les fiches catalogue. L&apos;équipe ELA
        vous répond sous 24–48h.
      </p>
      {loading ? (
        <div className="mt-8">
          <AccountLoadingSkeleton />
        </div>
      ) : error ? (
        <p className="mt-8 text-sm text-red-700">{error}</p>
      ) : bookings.length === 0 ? (
        <div className="mt-8 space-y-6">
          <EmptyState
            title="Aucune demande pour le moment"
            description="Parcourez nos services et envoyez une demande depuis une fiche — prix indicatifs, devis personnalisé."
          />
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/voitures">Voitures</Link>
            </Button>
            <Button asChild variant="outlineDark">
              <Link href="/villas">Villas</Link>
            </Button>
            <Button asChild variant="outlineDark">
              <Link href="/evenements">Événements</Link>
            </Button>
            <Button asChild variant="outlineDark">
              <Link href="/transferts">Transferts</Link>
            </Button>
          </div>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-[var(--ela-border)] overflow-hidden rounded-xl border border-[var(--ela-border)] bg-white">
          {bookings.map((b) => (
            <li key={b.id}>
              <Link
                href={`/mes-reservations/${b.id}`}
                className="flex flex-col gap-1 px-4 py-4 transition hover:bg-[var(--ela-soft)] sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-medium">
                    #{b.id} — {b.service_type}
                  </p>
                  <p className="text-sm text-[var(--ela-muted)]">
                    {b.start_at} → {b.end_at}
                  </p>
                </div>
                <div className="text-sm sm:text-right">
                  <p className="uppercase tracking-wide text-[var(--ela-muted)]">
                    {b.status}
                  </p>
                  <p>{formatXof(b.total)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
