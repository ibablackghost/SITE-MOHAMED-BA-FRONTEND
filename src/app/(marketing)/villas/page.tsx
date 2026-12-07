import { CatalogPage } from "@/components/catalog/catalog-page";
import { formatXof } from "@/lib/currency";
import { formatLocationLabel } from "@/lib/geo";
import { listVillas } from "@/services/villaApi";

export const metadata = {
  title: "Villas & résidences de luxe",
  description:
    "Villas premium à Dakar (Almadies, Ngor), Saly, Somone et Cap Skirring — sélection ELA Conciergerie.",
};

export default async function VillasPage() {
  const { items, isDemo } = await listVillas();

  return (
    <CatalogPage
      hero={{
        title: "Résidences d'exception",
        subtitle: "Villas & séjours",
        description:
          "Des adresses confidentielles face à l'océan ou nichées dans les plus beaux quartiers — pour séjours prolongés, retraites familiales ou réceptions privées.",
        image:
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=2000&q=80",
        breadcrumb: "Villas",
        stats: [
          { value: `${items.length}+`, label: "Résidences" },
          { value: "4", label: "Zones" },
          { value: "Concierge", label: "Sur place" },
        ],
      }}
      introTitle="Vivre le Sénégal autrement"
      introBody={[
        "Chaque villa allie architecture soignée et localisation stratégique — à Dakar (Almadies, Ngor…), sur la Petite Côte (Saly, Somone) ou à Cap Skirring.",
        "Staff à la demande, chef privé, sécurité 24/7 et coordination complète avec vos transferts et événements : l'expérience ELA commence avant même votre arrivée.",
      ]}
      highlights={[
        "Piscines, vues océan et espaces outdoor",
        "Check-in assisté et ménage premium",
        "Capacités de 4 à 12+ voyageurs",
        "Options chef, nounou et sécurité",
      ]}
      resultLabel="villas disponibles"
      searchPlaceholder="Rechercher une villa ou un quartier…"
      destinations={["Dakar", "Saly", "Somone", "Cap Skirring"]}
      filterGroups={[
        {
          title: "Quartier (Dakar)",
          options: ["Almadies", "Ngor", "Corniche", "Plateau"],
        },
        {
          title: "Capacité",
          options: ["2-4 voyageurs", "5-8 voyageurs", "9+ voyageurs"],
        },
        {
          title: "Équipements",
          options: ["Piscine", "Vue océan", "Wi-Fi", "Chef à domicile", "Sécurité 24/7"],
        },
        {
          title: "Offres",
          options: ["Sélection ELA", "Vue mer", "Petit-déj. inclus"],
        },
      ]}
      items={items.map((villa, i) => ({
        id: villa.id,
        href: `/villas/${villa.id}`,
        title: villa.title,
        location: formatLocationLabel(villa.location) || "Sénégal",
        subtitle: villa.location
          ? `${formatLocationLabel(villa.location)} · proche des plages`
          : "Destination premium",
        detail:
          villa.bedrooms != null && villa.capacity != null
            ? `${villa.bedrooms} chambres · jusqu'à ${villa.capacity} voyageurs`
            : "Résidence premium",
        highlight: "Annulation flexible selon conditions",
        amenities: villa.amenities?.length
          ? villa.amenities
          : ["Piscine", "Wi-Fi", "Climatisation", "Sécurité"],
        price: formatXof(villa.pricePerNight),
        priceNote: "Tarif / nuit",
        imageUrl: villa.imageUrl,
        badge: i === 0 ? "Sélection ELA" : i === 1 ? "Vue mer" : undefined,
        rating: 4.9 - (i % 3) * 0.1,
        reviews: 140 - i * 10,
        ctaLabel: "Voir disponibilité",
      }))}
      isDemo={isDemo}
      emptyTitle="Aucune villa trouvée"
      ctaTitle="Vous cherchez une villa précise ?"
      ctaBody="Dates, capacité, quartier, ambiance — nous composons une shortlist sur mesure."
    />
  );
}
