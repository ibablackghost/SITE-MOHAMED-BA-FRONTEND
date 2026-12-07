"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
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
      <h1 className="text-3xl">Mes réservations</h1>
      {loading ? (
        <p className="mt-8 text-sm text-[var(--ela-muted)]">Chargement…</p>
      ) : error ? (
        <p className="mt-8 text-sm text-red-700">{error}</p>
      ) : bookings.length === 0 ? (
        <EmptyState
          title="Aucune réservation"
          description="Explorez nos services pour planifier votre prochain séjour."
        />
      ) : (
        <ul className="mt-8 divide-y divide-[var(--ela-border)] border border-[var(--ela-border)] bg-white">
          {bookings.map((b) => (
            <li key={b.id}>
              <Link
                href={`/mes-reservations/${b.id}`}
                className="flex flex-col gap-1 px-4 py-4 hover:bg-[var(--ela-border)]/30 sm:flex-row sm:items-center sm:justify-between"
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
