"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MsApiError } from "@/lib/ms-api";
import { requestQuote } from "@/services/eventApi";

function DevisForm() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("event_id");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      await requestQuote({
        event_id: eventId ? Number(eventId) : undefined,
        first_name: String(fd.get("first_name") || ""),
        last_name: String(fd.get("last_name") || ""),
        email: String(fd.get("email") || ""),
        phone: String(fd.get("phone") || ""),
        event_type: String(fd.get("event_type") || ""),
        date: String(fd.get("date") || ""),
        location: String(fd.get("location") || ""),
        message: String(fd.get("message") || ""),
      });
      setSuccess("Votre demande de devis a été envoyée. Nous vous recontactons rapidement.");
      e.currentTarget.reset();
    } catch (err) {
      setError(err instanceof MsApiError ? err.message : "Envoi impossible pour le moment");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 max-w-xl space-y-4">
      {eventId ? (
        <p className="text-sm text-[var(--ela-muted)]">Prestation concernée : #{eventId}</p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="first_name">Prénom</Label>
          <Input id="first_name" name="first_name" required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="last_name">Nom</Label>
          <Input id="last_name" name="last_name" required />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone">Téléphone</Label>
        <Input id="phone" name="phone" placeholder="+221…" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="event_type">Type d&apos;événement</Label>
        <select
          id="event_type"
          name="event_type"
          className="h-11 w-full border border-[var(--ela-border)] bg-white px-3 text-sm"
          defaultValue="mariage"
        >
          <option value="mariage">Mariage</option>
          <option value="anniversaire">Anniversaire</option>
          <option value="professionnel">Professionnel</option>
          <option value="soiree">Soirée privée</option>
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="date">Date souhaitée</Label>
          <Input id="date" name="date" type="date" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="location">Lieu</Label>
          <Input id="location" name="location" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">Votre projet</Label>
        <Textarea id="message" name="message" required />
      </div>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {success ? <p className="text-sm text-emerald-700">{success}</p> : null}
      <Button type="submit" variant="champagne" disabled={loading}>
        Envoyer la demande
      </Button>
    </form>
  );
}

export default function DevisPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs uppercase tracking-[0.25em] text-[var(--ela-gold)]">
        Événementiel
      </p>
      <h1 className="mt-2 text-4xl">Demande de devis</h1>
      <p className="mt-3 max-w-xl text-[var(--ela-muted)]">
        Décrivez votre projet — notre équipe vous répond avec une proposition sur mesure.
      </p>
      <Suspense fallback={<p className="mt-10 text-sm text-[var(--ela-muted)]">Chargement…</p>}>
        <DevisForm />
      </Suspense>
    </div>
  );
}
