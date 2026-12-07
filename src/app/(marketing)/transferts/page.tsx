import { CatalogPage } from "@/components/catalog/catalog-page";
import { formatXof } from "@/lib/currency";
import { listTransfers } from "@/services/transferApi";

export const metadata = {
  title: "Transferts aéroport & chauffeurs privés",
  description:
    "Transferts DSS, chauffeur à la journée et trajets interurbains premium avec ELA Conciergerie.",
};

export default async function TransfertsPage() {
  const { items, isDemo } = await listTransfers();

  return (
    <CatalogPage
      hero={{
        title: "Arrivez sans friction",
        subtitle: "Transferts & chauffeurs",
        description:
          "Accueil personnalisé à l'aéroport, chauffeur privé à la journée et liaisons Dakar–Saly — ponctualité, discrétion et confort absolu.",
        image:
          "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=2000&q=80",
        breadcrumb: "Transferts",
        stats: [
          { value: "DSS", label: "Aéroport" },
          { value: "Suivi vol", label: "Inclus" },
          { value: "VIP", label: "Accueil" },
        ],
      }}
      introTitle="Le premier geste d'une conciergerie d'exception"
      introBody={[
        "Votre chauffeur vous attend avec une pancarte nominative, suit votre vol en temps réel et vous conduit directement à votre villa, hôtel ou rendez-vous.",
        "Pour les journées professionnelles ou les déplacements entre Dakar et la Petite Côte, nous mettons à disposition berlines et SUV climatisés, avec eau, Wi-Fi et assistance bagages.",
      ]}
      highlights={[
        "Suivi de vol & attente flexible",
        "Chauffeurs bilingues & discrets",
        "Berline ou SUV selon le besoin",
        "Facturation entreprise disponible",
      ]}
      resultLabel="transferts disponibles"
      searchPlaceholder="Rechercher un type de transfert…"
      destinations={["Aéroport DSS", "Dakar", "Saly", "Petite Côte"]}
      filterGroups={[
        {
          title: "Quartier (Dakar)",
          options: ["Almadies", "Ngor", "Plateau", "Corniche"],
        },
        {
          title: "Type",
          options: ["Aéroport", "Chauffeur", "Interurbain", "Corporate"],
        },
        {
          title: "Véhicule",
          options: ["Berline", "SUV", "Berline ou SUV"],
        },
        {
          title: "Options",
          options: ["Suivi de vol", "Wi-Fi", "Bagages", "VIP"],
        },
      ]}
      items={items.map((t, i) => ({
        id: t.id,
        href: `/transferts/${t.id}`,
        title: t.title,
        location: t.category || "Transfert",
        subtitle: t.vehicleType
          ? `Véhicule ${t.vehicleType} · porte-à-porte`
          : "Service privé porte-à-porte",
        detail:
          t.maxPassengers != null
            ? `Jusqu'à ${t.maxPassengers} passagers`
            : "Capacité adaptée",
        highlight: "Accueil nominatif & suivi de vol",
        amenities: [
          t.vehicleType || "Véhicule premium",
          "Climatisation",
          "Eau & Wi-Fi",
          "Aide bagages",
        ],
        price: formatXof(t.priceFrom),
        priceNote: "À partir de",
        imageUrl: t.imageUrl,
        badge: i === 0 ? "VIP" : i === 1 ? "Journée" : undefined,
        rating: 4.8,
        reviews: 95 - i * 8,
        ctaLabel: "Voir disponibilité",
      }))}
      isDemo={isDemo}
      emptyTitle="Aucun transfert trouvé"
      ctaTitle="Planifier un transfert"
      ctaBody="Indiquez vol, horaires et adresse — nous confirmons véhicule et chauffeur."
      ctaLabel="Réserver un transfert"
    />
  );
}
