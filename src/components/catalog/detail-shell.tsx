"use client";

import Link from "next/link";
import { Heart, Share2 } from "lucide-react";
import { DemandForm } from "@/components/demande/demand-form";
import { DemoDataBadge } from "@/components/shared/demo-data-badge";
import { SafeImage } from "@/components/shared/safe-image";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { Button } from "@/components/ui/button";
import type { ServiceType } from "@/lib/types";

type Props = {
  serviceType: ServiceType;
  id: number;
  title: string;
  location?: string;
  priceLabel: string;
  description?: string;
  images: string[];
  highlights?: string[];
  facilities?: string[];
  isDemo?: boolean;
  badge?: string;
  catalogHref: string;
  catalogLabel: string;
  rating?: number;
  reviews?: number;
  /** Events = devis only, no displayed price */
  quoteOnly?: boolean;
};

export function DetailShell({
  serviceType,
  id,
  title,
  location,
  priceLabel,
  description,
  images,
  highlights = [],
  facilities = [],
  isDemo,
  badge,
  catalogHref,
  catalogLabel,
  rating = 4.8,
  reviews = 86,
  quoteOnly = false,
}: Props) {
  const gallery = images.length
    ? images
    : ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=80"];

  return (
    <div className="bg-white">
      {/* Sticky secondary nav like GoTrip */}
      <div className="sticky top-0 z-30 border-b border-[var(--ela-border)] bg-white/95 backdrop-blur">
        <div className="container-ela flex h-14 items-center gap-6 overflow-x-auto text-sm">
          {[
            { href: "#overview", label: "Aperçu" },
            { href: "#booking", label: "Demande" },
            { href: "#facilities", label: "Équipements" },
            { href: "#reviews", label: "Avis" },
          ].map((t) => (
            <a
              key={t.href}
              href={t.href}
              className="shrink-0 font-medium text-[var(--ela-muted)] hover:text-[var(--ela-black)]"
            >
              {t.label}
            </a>
          ))}
          <Button asChild size="sm" className="ml-auto shrink-0">
            <a href="#booking">Demander</a>
          </Button>
        </div>
      </div>

      <div className="container-ela py-8">
        <Link
          href={catalogHref}
          className="text-sm font-medium text-[var(--ela-gold)] hover:underline"
        >
          ← {catalogLabel}
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {badge ? (
                <span className="rounded bg-[var(--ela-black)] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                  {badge}
                </span>
              ) : null}
              {isDemo ? <DemoDataBadge /> : null}
            </div>
            <h1 className="mt-2 text-3xl font-semibold text-[var(--ela-black)] sm:text-4xl">
              {title}
            </h1>
            {location ? (
              <p className="mt-2 text-[var(--ela-muted)]">{location}</p>
            ) : null}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="rating-badge">{rating.toFixed(1)}</span>
              <span className="font-medium">Exceptionnel</span>
              <span className="text-[var(--ela-muted)]">{reviews} avis</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ela-border)] hover:border-[var(--ela-gold)]"
              aria-label="Partager"
            >
              <Share2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ela-border)] hover:border-[var(--ela-gold)]"
              aria-label="Favoris"
            >
              <Heart className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Gallery grid GoTrip-style */}
        <div className="mt-6 grid gap-2 sm:grid-cols-4 sm:grid-rows-2 sm:gap-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[420px]">
            <SafeImage src={gallery[0]} alt={title} fill className="object-cover" sizes="60vw" priority />
          </div>
          {(gallery[1] ? gallery.slice(1, 5) : [gallery[0], gallery[0], gallery[0], gallery[0]]).map(
            (src, i) => (
              <div
                key={`${src}-${i}`}
                className="relative hidden aspect-[4/3] overflow-hidden rounded-xl sm:block"
              >
                <SafeImage src={src} alt="" fill className="object-cover" sizes="25vw" />
                {i === 3 ? (
                  <div className="absolute inset-0 flex items-end justify-end bg-black/25 p-3">
                    <span className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[var(--ela-black)]">
                      Voir toutes les photos
                    </span>
                  </div>
                ) : null}
              </div>
            )
          )}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-10">
            <section id="overview">
              <h2 className="text-xl font-semibold">Aperçu</h2>
              <p className="mt-3 leading-relaxed text-[var(--ela-muted)]">
                {description ??
                  (quoteOnly
                    ? "Formule sur mesure orchestrée par ELA Conciergerie. Chaque projet fait l'objet d'un devis personnalisé."
                    : "Prestation premium sélectionnée par ELA Conciergerie. Disponibilités et tarifs confirmés sur demande.")}
              </p>
              <p className="mt-4 text-lg font-semibold text-[var(--ela-gold)]">
                {quoteOnly ? "Sur devis" : priceLabel}
              </p>
              <p className="mt-1 text-xs text-[var(--ela-muted)]">
                {quoteOnly
                  ? "Proposition personnalisée sous 48h — aucun tarif public"
                  : "Tarif indicatif — devis sur demande"}
              </p>
              <WhatsAppButton
                className="mt-4"
                message={`Bonjour ELA, je suis intéressé par ${title} (id ${id}).`}
              />
            </section>

            {highlights.length > 0 ? (
              <section>
                <h2 className="text-xl font-semibold">Points forts</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-xl border border-[var(--ela-border)] bg-[var(--ela-soft)] px-4 py-3 text-sm"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section id="facilities">
              <h2 className="text-xl font-semibold">Équipements & services</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {(facilities.length
                  ? facilities
                  : [
                      "Assistance conciergerie",
                      "Demande sans engagement",
                      "Support WhatsApp",
                      "Devis personnalisé",
                    ]
                ).map((f) => (
                  <li key={f} className="text-sm text-[var(--ela-muted)]">
                    — {f}
                  </li>
                ))}
              </ul>
            </section>

            <section id="reviews" className="rounded-2xl border border-[var(--ela-border)] p-6">
              <div className="flex items-center gap-3">
                <span className="rating-badge text-base">{rating.toFixed(1)}</span>
                <div>
                  <p className="font-semibold">Exceptionnel</p>
                  <p className="text-sm text-[var(--ela-muted)]">{reviews} avis clients</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ela-muted)]">
                “Expérience fluide et haut de gamme. L&apos;équipe ELA a anticipé chaque détail.”
              </p>
            </section>
          </div>

          <aside id="booking" className="lg:sticky lg:top-20 lg:self-start">
            <div className="mb-3 rounded-xl border border-[var(--ela-gold)]/40 bg-[var(--ela-gold-soft)] px-4 py-3 text-sm text-[var(--ela-black)]">
              {quoteOnly
                ? "Chaque événement est unique — envoyez votre brief, nous préparons un devis sous 48h."
                : "Tarif indicatif — envoyez votre demande, l'équipe ELA vous répond avec un devis."}
            </div>
            <DemandForm
              serviceType={serviceType}
              resourceId={id}
              isDemo={isDemo}
              eventTypeDefault={
                serviceType === "event" ? badge || title : undefined
              }
            />
          </aside>
        </div>
      </div>
    </div>
  );
}
