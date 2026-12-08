"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type ServiceTab = "car" | "villa" | "event" | "transfer";

const TABS: { id: ServiceTab; label: string; href: string }[] = [
  { id: "car", label: "Voiture", href: "/voitures" },
  { id: "villa", label: "Villa", href: "/villas" },
  { id: "event", label: "Événement", href: "/evenements" },
  { id: "transfer", label: "Transfert", href: "/transferts" },
];

export function HeroSearch() {
  const router = useRouter();
  const [tab, setTab] = useState<ServiceTab>("villa");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState("2");
  const [driver, setDriver] = useState("avec");
  const [eventType, setEventType] = useState("mariage");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");

  const target = useMemo(() => TABS.find((t) => t.id === tab)!, [tab]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (tab === "car") {
      if (from) params.set("from", from);
      if (to) params.set("to", to);
      params.set("driver", driver);
    }
    if (tab === "villa") {
      if (location) params.set("location", location);
      if (from) params.set("from", from);
      if (to) params.set("to", to);
      params.set("guests", guests);
    }
    if (tab === "event") {
      params.set("type", eventType);
      if (from) params.set("date", from);
      if (location) params.set("lieu", location);
    }
    if (tab === "transfer") {
      if (pickup) params.set("from", pickup);
      if (dropoff) params.set("to", dropoff);
      if (from) params.set("datetime", from);
      params.set("passengers", guests);
    }
    const q = params.toString();
    router.push(q ? `${target.href}?${q}` : target.href);
  }

  return (
    <div id="reserver" className="w-full max-w-5xl">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-5 text-white sm:justify-start">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "pb-1 text-[15px] font-medium transition",
              tab === t.id
                ? "border-b-2 border-[var(--ela-gold)] text-white"
                : "text-white/70 hover:text-white"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form
        onSubmit={onSubmit}
        className="flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-xl sm:flex-row sm:items-end sm:gap-0 sm:rounded-full sm:p-2 sm:pl-6"
      >
        {tab === "villa" && (
          <>
            <Field label="Destination">
              <Input
                className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                placeholder="Où allez-vous ?"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </Field>
            <Divider />
            <Field label="Arrivée – Départ">
              <div className="flex gap-2">
                <Input
                  type="date"
                  className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                />
                <Input
                  type="date"
                  className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                />
              </div>
            </Field>
            <Divider />
            <Field label="Voyageurs">
              <Input
                type="number"
                min={1}
                className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              />
            </Field>
          </>
        )}

        {tab === "car" && (
          <>
            <Field label="Début">
              <Input
                type="datetime-local"
                className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
            </Field>
            <Divider />
            <Field label="Fin">
              <Input
                type="datetime-local"
                className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </Field>
            <Divider />
            <Field label="Chauffeur">
              <select
                className="h-10 w-full bg-transparent text-base text-[var(--ela-black)] outline-none sm:text-sm"
                value={driver}
                onChange={(e) => setDriver(e.target.value)}
              >
                <option value="avec">Avec chauffeur</option>
                <option value="sans">Sans chauffeur</option>
              </select>
            </Field>
          </>
        )}

        {tab === "event" && (
          <>
            <Field label="Type">
              <select
                className="h-10 w-full bg-transparent text-base outline-none sm:text-sm"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
              >
                <option value="mariage">Mariage</option>
                <option value="anniversaire">Anniversaire</option>
                <option value="professionnel">Professionnel</option>
                <option value="soiree">Soirée privée</option>
              </select>
            </Field>
            <Divider />
            <Field label="Date">
              <Input
                type="date"
                className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
            </Field>
            <Divider />
            <Field label="Lieu">
              <Input
                className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                placeholder="Lieu de l'événement"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </Field>
          </>
        )}

        {tab === "transfer" && (
          <>
            <Field label="Départ">
              <Input
                className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                placeholder="Aéroport ou adresse"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
              />
            </Field>
            <Divider />
            <Field label="Arrivée">
              <Input
                className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                placeholder="Adresse d'arrivée"
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
              />
            </Field>
            <Divider />
            <Field label="Date & heure">
              <Input
                type="datetime-local"
                className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
            </Field>
          </>
        )}

        <Button
          type="submit"
          size="lg"
          className="shrink-0 rounded-xl sm:ml-2 sm:rounded-full sm:px-8"
        >
          <Search className="h-4 w-4" />
          Rechercher
        </Button>
      </form>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 flex-1 px-1 sm:px-3">
      <p className="mb-0.5 text-xs font-medium text-[var(--ela-muted)]">{label}</p>
      {children}
    </div>
  );
}

function Divider() {
  return <div className="hidden h-10 w-px bg-[var(--ela-border)] sm:block" />;
}
