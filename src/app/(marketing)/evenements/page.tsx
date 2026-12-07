import { CatalogPage } from "@/components/catalog/catalog-page";
import { formatXof } from "@/lib/currency";
import { listEvents } from "@/services/eventApi";

export const metadata = {
  title: "Événementiel privé & corporate",
  description:
    "Mariages, team buildings, séminaires, incentives et soirées entreprise orchestrés par ELA Conciergerie.",
};

function eventLocationHint(title?: string, description?: string): string {
  const hay = `${title || ""} ${description || ""}`.toLowerCase();
  if (hay.includes("saly") || hay.includes("petite côte") || hay.includes("petite cote")) {
    return "Organisation · Saly / Petite Côte";
  }
  if (hay.includes("almadies")) return "Organisation · Almadies, Dakar";
  if (hay.includes("corniche")) return "Organisation · Corniche, Dakar";
  if (hay.includes("ngor")) return "Organisation · Ngor, Dakar";
  return "Organisation · Dakar & côte";
}

export default async function EvenementsPage() {
  const { items, isDemo } = await listEvents();

  return (
    <CatalogPage
      hero={{
        title: "Des moments inoubliables",
        subtitle: "Événementiel",
        description:
          "Mariages confidentiels, team buildings, séminaires, incentives et soirées corporate — scénographie, traiteur et coordination jour J.",
        image:
          "https://images.unsplash.com/photo-1519741497674-611481863552?w=2000&q=80",
        breadcrumb: "Événements",
        stats: [
          { value: "Sur mesure", label: "Formules" },
          { value: "Corporate", label: "Team & board" },
          { value: "360°", label: "Prestations" },
        ],
      }}
      introTitle="Privé ou corporate, une même exigence"
      introBody={[
        "Nous concevons des expériences élégantes et fluides, du premier brief à la dernière note de musique. Chaque détail — lumière, table, accueil VIP — est orchestré.",
        "Team building à Saly, séminaire en villa, lancement produit rooftop ou mariage sur la corniche : ELA rassemble les meilleurs prestataires sous une direction unique.",
      ]}
      highlights={[
        "Team building & incentives",
        "Séminaires et retreats",
        "Mariages & soirées privées",
        "Devis personnalisé sous 48h",
      ]}
      resultLabel="formules événementielles"
      searchPlaceholder="Rechercher un type d'événement…"
      destinations={["Dakar", "Saly", "Petite Côte"]}
      filterGroups={[
        {
          title: "Quartier (Dakar)",
          options: ["Almadies", "Ngor", "Corniche", "Plateau"],
        },
        {
          title: "Type",
          options: [
            "Mariage",
            "Anniversaire",
            "Soirée privée",
            "Team building",
            "Séminaire",
            "Lancement produit",
            "Soirée entreprise",
            "Incentive",
          ],
        },
        {
          title: "Prestations",
          options: [
            "Décoration",
            "Traiteur",
            "Sonorisation",
            "Photographe",
            "Coordination",
          ],
        },
        {
          title: "Offres",
          options: ["Sur mesure", "Corporate", "Incentive"],
        },
      ]}
      items={items.map((event, i) => ({
        id: event.id,
        href: `/evenements/${event.id}`,
        title: event.title,
        location: event.category || "Événement",
        subtitle: eventLocationHint(event.title, event.description),
        detail: "Formule personnalisable selon votre brief",
        highlight: "Devis sous 48h ouvrées",
        amenities: event.includes?.length
          ? event.includes
          : ["Décoration", "Traiteur", "Coordination"],
        price:
          event.priceFrom != null ? formatXof(event.priceFrom) : "Sur devis",
        priceNote: event.priceFrom != null ? "À partir de" : "Tarification",
        imageUrl: event.imageUrl,
        badge:
          i === 0
            ? "Sur mesure"
            : event.category === "Team building" ||
                event.category === "Incentive" ||
                event.category === "Séminaire"
              ? "Corporate"
              : undefined,
        rating: 4.7,
        reviews: 64 - i * 3,
        ctaLabel: "Demander un devis",
      }))}
      isDemo={isDemo}
      emptyTitle="Aucune formule trouvée"
      ctaTitle="Parlons de votre événement"
      ctaBody="Partagez la date, le lieu et l'ambiance souhaitée — nous préparons une proposition complète."
      ctaHref="/devis"
      ctaLabel="Demander un devis"
    />
  );
}
