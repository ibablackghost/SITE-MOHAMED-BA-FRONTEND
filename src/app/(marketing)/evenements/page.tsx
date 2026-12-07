import { CatalogPage } from "@/components/catalog/catalog-page";
import { formatXof } from "@/lib/currency";
import { listEvents } from "@/services/eventApi";

export const metadata = {
  title: "Événementiel privé & corporate",
  description:
    "Mariages, anniversaires, soirées privées et événements professionnels orchestrés par ELA Conciergerie.",
};

export default async function EvenementsPage() {
  const { items, isDemo } = await listEvents();

  return (
    <CatalogPage
      hero={{
        title: "Des moments inoubliables",
        subtitle: "Événementiel",
        description:
          "Mariages confidentiels, soirées rooftop, anniversaires et réceptions corporate — scénographie, traiteur, sonorisation et coordination jour J.",
        image:
          "https://images.unsplash.com/photo-1519741497674-611481863552?w=2000&q=80",
        breadcrumb: "Événements",
        stats: [
          { value: "Sur mesure", label: "Formules" },
          { value: "Jour J", label: "Coordination" },
          { value: "360°", label: "Prestations" },
        ],
      }}
      introTitle="L'art de recevoir, sans compromis"
      introBody={[
        "Nous concevons des expériences élégantes et fluides, du premier brief à la dernière note de musique. Chaque détail — lumière, table, accueil VIP — est orchestré.",
        "Que vous organisiez un mariage intimiste sur la corniche ou un cocktail corporate à Dakar, ELA rassemble les meilleurs prestataires locaux sous une direction artistique unique.",
      ]}
      highlights={[
        "Décoration & scénographie signature",
        "Traiteur et softs premium",
        "Sonorisation / DJ / photo-vidéo",
        "Devis personnalisé sous 48h",
      ]}
      resultLabel="formules événementielles"
      searchPlaceholder="Rechercher un type d'événement…"
      destinations={["Dakar", "Saly", "Almadies", "Corniche"]}
      filterGroups={[
        {
          title: "Type",
          options: ["Mariage", "Anniversaire", "Professionnel", "Soirée privée"],
        },
        {
          title: "Prestations",
          options: ["Décoration", "Traiteur", "Sonorisation", "Photographe", "Coordination"],
        },
        {
          title: "Offres",
          options: ["Sur mesure", "Corporate"],
        },
      ]}
      items={items.map((event, i) => ({
        id: event.id,
        href: `/evenements/${event.id}`,
        title: event.title,
        location: event.category || "Événement",
        subtitle: "Organisation complète · Dakar & côte",
        detail: "Formule personnalisable selon votre brief",
        highlight: "Devis sous 48h ouvrées",
        amenities: event.includes?.length
          ? event.includes
          : ["Décoration", "Traiteur", "Coordination"],
        price:
          event.priceFrom != null ? formatXof(event.priceFrom) : "Sur devis",
        priceNote: event.priceFrom != null ? "À partir de" : "Tarification",
        imageUrl: event.imageUrl,
        badge: i === 0 ? "Sur mesure" : i === 1 ? "Corporate" : undefined,
        rating: 4.7,
        reviews: 64 - i * 5,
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
