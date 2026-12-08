"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MsApiError } from "@/lib/ms-api";
import type { ServiceType } from "@/lib/types";
import { submitDemande } from "@/services/demandeApi";

type Props = {
  serviceType: ServiceType;
  resourceId?: number;
  isDemo?: boolean;
  eventTypeDefault?: string;
};

function toApiDateTime(localValue: string): string {
  if (!localValue) return "";
  const [date, time] = localValue.split("T");
  if (!date) return "";
  const hhmm = time ? `${time}:00`.slice(0, 8) : "12:00:00";
  return `${date} ${hhmm}`;
}

export function DemandForm({
  serviceType,
  resourceId,
  isDemo,
  eventTypeDefault,
}: Props) {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [withDriver, setWithDriver] = useState(false);
  const [withChef, setWithChef] = useState(false);
  const [withHousekeeping, setWithHousekeeping] = useState(false);
  const [eventType, setEventType] = useState(eventTypeDefault || "");
  const [guests, setGuests] = useState("");
  const [tier, setTier] = useState<"standard" | "luxe">("standard");
  const [fromAddress, setFromAddress] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [passengers, setPassengers] = useState("2");
  const [luggage, setLuggage] = useState("2");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ctaLabel =
    serviceType === "event" ? "Demander un devis" : "Envoyer ma demande";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        service_type: serviceType,
        resource_id: resourceId,
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim() || undefined,
        ...(serviceType === "car" || serviceType === "villa" || serviceType === "transfer"
          ? {
              start_at: toApiDateTime(start) || undefined,
              end_at: toApiDateTime(end || start) || undefined,
            }
          : {}),
        ...(serviceType === "car" ? { with_driver: withDriver } : {}),
        ...(serviceType === "villa"
          ? { with_chef: withChef, with_housekeeping: withHousekeeping }
          : {}),
        ...(serviceType === "event"
          ? {
              event_type: eventType.trim() || undefined,
              guests: guests ? Number(guests) : undefined,
            }
          : {}),
        ...(serviceType === "transfer"
          ? {
              tier,
              from_address: fromAddress.trim() || undefined,
              to_address: toAddress.trim() || undefined,
              passengers: passengers ? Number(passengers) : undefined,
              luggage: luggage ? Number(luggage) : undefined,
            }
          : {}),
      };

      const res = await submitDemande(payload, { isDemo });
      if (!res?.id) {
        setError("La demande n'a pas été confirmée par le serveur.");
        return;
      }
      router.push(`/demande/merci?id=${res.id}`);
    } catch (err) {
      setError(
        err instanceof MsApiError
          ? err.message
          : "Impossible d'envoyer la demande."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-[var(--ela-border)] bg-white p-5 shadow-[0_12px_40px_rgba(17,17,17,0.06)]"
    >
      <h3 className="text-lg font-semibold text-[var(--ela-black)]">
        {serviceType === "event" ? "Demande de devis" : "Votre demande"}
      </h3>
      <p className="mt-1 text-sm text-[var(--ela-muted)]">
        {serviceType === "event"
          ? "Pas de tarif public — l'équipe ELA établit un devis selon votre brief."
          : "Tarif indicatif sur la fiche — réponse et devis par l'équipe ELA."}
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="first_name">Prénom</Label>
          <Input
            id="first_name"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            autoComplete="given-name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="last_name">Nom</Label>
          <Input
            id="last_name"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            autoComplete="family-name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Téléphone</Label>
          <Input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            placeholder="+221…"
          />
        </div>
      </div>

      {(serviceType === "car" ||
        serviceType === "villa" ||
        serviceType === "transfer") && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="start">Début</Label>
            <Input
              id="start"
              type="datetime-local"
              required
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="end">Fin</Label>
            <Input
              id="end"
              type="datetime-local"
              required={serviceType !== "transfer"}
              value={end}
              onChange={(e) => setEnd(e.target.value)}
            />
          </div>
        </div>
      )}

      {serviceType === "car" && (
        <label className="mt-4 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={withDriver}
            onChange={(e) => setWithDriver(e.target.checked)}
            className="h-4 w-4 accent-[var(--ela-gold)]"
          />
          Avec chauffeur
        </label>
      )}

      {serviceType === "villa" && (
        <div className="mt-4 space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={withChef}
              onChange={(e) => setWithChef(e.target.checked)}
              className="h-4 w-4 accent-[var(--ela-gold)]"
            />
            Chef privé
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={withHousekeeping}
              onChange={(e) => setWithHousekeeping(e.target.checked)}
              className="h-4 w-4 accent-[var(--ela-gold)]"
            />
            Femme de ménage
          </label>
        </div>
      )}

      {serviceType === "event" && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="event_type">Type d&apos;événement</Label>
            <Input
              id="event_type"
              required
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              placeholder="Team building, mariage…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="guests">Nombre d&apos;invités</Label>
            <Input
              id="guests"
              type="number"
              min={1}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            />
          </div>
        </div>
      )}

      {serviceType === "transfer" && (
        <div className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label>Catégorie</Label>
            <div className="grid grid-cols-2 gap-2">
              {(["standard", "luxe"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTier(value)}
                  className={
                    tier === value
                      ? "rounded-lg border border-[var(--ela-gold)] bg-[var(--ela-gold-soft)] px-3 py-2.5 text-sm font-semibold capitalize"
                      : "rounded-lg border border-[var(--ela-border)] px-3 py-2.5 text-sm capitalize"
                  }
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="from">Départ</Label>
              <Input
                id="from"
                required
                value={fromAddress}
                onChange={(e) => setFromAddress(e.target.value)}
                placeholder="Aéroport DSS"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">Arrivée</Label>
              <Input
                id="to"
                required
                value={toAddress}
                onChange={(e) => setToAddress(e.target.value)}
                placeholder="Plateau Dakar"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="passengers">Passagers</Label>
              <Input
                id="passengers"
                type="number"
                min={1}
                required
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="luggage">Bagages</Label>
              <Input
                id="luggage"
                type="number"
                min={0}
                value={luggage}
                onChange={(e) => setLuggage(e.target.value)}
              />
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 space-y-2">
        <Label htmlFor="message">Message</Label>
        <textarea
          id="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex w-full rounded-lg border border-[var(--ela-border)] bg-white px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ela-gold)] sm:text-sm"
          placeholder="Précisez vos besoins…"
        />
      </div>

      {error ? (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}

      <Button type="submit" className="mt-5 w-full" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Envoi en cours…
          </>
        ) : (
          ctaLabel
        )}
      </Button>
    </form>
  );
}
