import { CatalogPage } from "@/components/catalog/catalog-page";
import { formatXof } from "@/lib/currency";
import { listCars } from "@/services/carApi";

export const metadata = {
  title: "Location de voitures premium",
  description:
    "Berlines et SUV de luxe à Dakar — avec ou sans chauffeur, orchestrés par ELA Conciergerie.",
};

export default async function VoituresPage() {
  const { items, isDemo } = await listCars();

  return (
    <CatalogPage
      hero={{
        title: "Roulez en excellence",
        subtitle: "Location de voitures",
        description:
          "Une flotte premium pour vos déplacements d'affaires, transferts VIP et escapades sur la côte sénégalaise — avec ou sans chauffeur.",
        image:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=2000&q=80",
        breadcrumb: "Voitures",
        stats: [
          { value: `${items.length}+`, label: "Véhicules" },
          { value: "24/7", label: "Assistance" },
          { value: "VIP", label: "Chauffeurs" },
        ],
      }}
      introTitle="La liberté d'un véhicule d'exception"
      introBody={[
        "Berlines allemandes, SUV de prestige et véhicules avec chauffeur : chaque modèle est sélectionné pour le confort, la discrétion et la présence.",
        "Que vous arriviez à l'aéroport Blaise Diagne ou que vous rejoigniez Saly, notre équipe organise la mise à disposition, les options et le suivi pendant toute la durée de location.",
      ]}
      highlights={[
        "Avec ou sans chauffeur bilingue",
        "Livraison possible à l'hôtel ou à la villa",
        "Assurance & assistance routière",
        "Tarifs journaliers clairs en XOF",
      ]}
      resultLabel="véhicules disponibles"
      searchPlaceholder="Rechercher une marque ou un modèle…"
      destinations={["Dakar", "Saly", "Aéroport DSS", "Petite Côte"]}
      filterGroups={[
        {
          title: "Catégorie",
          options: ["Berline", "SUV", "SUV sport", "Berline luxe"],
        },
        {
          title: "Options",
          options: ["Avec chauffeur", "Sans chauffeur", "Automatique", "Climatisation"],
        },
        {
          title: "Offres",
          options: ["Best seller", "Top rated", "Livraison incluse"],
        },
      ]}
      items={items.map((car, i) => ({
        id: car.id,
        href: `/voitures/${car.id}`,
        title: car.title,
        location: car.brand || "Marque premium",
        subtitle: `${car.category || "Véhicule"} · Disponible à Dakar`,
        detail: car.withDriverAvailable === false
          ? "Location sans chauffeur"
          : "Location avec ou sans chauffeur",
        highlight: "Annulation flexible selon conditions",
        amenities: [
          car.transmission || "Automatique",
          "Climatisation",
          car.withDriverAvailable === false ? "Sans chauffeur" : "Chauffeur dispo",
          "GPS",
        ],
        price: `${formatXof(car.pricePerDay)}`,
        priceNote: "Tarif / jour",
        imageUrl: car.imageUrl,
        badge: i === 0 ? "Best seller" : i === 1 ? "Top rated" : undefined,
        rating: 4.8 - (i % 3) * 0.1,
        reviews: 180 - i * 12,
        ctaLabel: "Voir disponibilité",
      }))}
      isDemo={isDemo}
      emptyTitle="Aucun véhicule trouvé"
      ctaTitle="Besoin d'un véhicule précis ?"
      ctaBody="Indiquez vos dates, le type de trajet et vos préférences — nous trouvons le modèle idéal."
    />
  );
}
