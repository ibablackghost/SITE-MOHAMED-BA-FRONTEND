import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailShell } from "@/components/catalog/detail-shell";
import { Button } from "@/components/ui/button";
import { formatXof } from "@/lib/currency";
import { getEvent } from "@/services/eventApi";

type Props = { params: Promise<{ id: string }> };

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) notFound();

  let data: Awaited<ReturnType<typeof getEvent>>;
  try {
    data = await getEvent(numericId);
  } catch {
    notFound();
  }

  const { item, isDemo } = data;
  const images = item.gallery?.length
    ? item.gallery
    : item.imageUrl
      ? [item.imageUrl]
      : [];

  return (
    <div>
      <DetailShell
        serviceType="event"
        id={item.id}
        title={item.title}
        location={item.category}
        priceLabel={
          item.priceFrom != null
            ? `À partir de ${formatXof(item.priceFrom)}`
            : "Sur devis"
        }
        description={item.description}
        images={images}
        isDemo={isDemo}
        badge="Sur mesure"
        catalogHref="/evenements"
        catalogLabel="Tous les événements"
        highlights={[
          "Scénographie & décoration",
          "Coordination jour J",
          "Traiteur & boissons",
          "Sonorisation / photo",
        ]}
        facilities={
          item.includes?.length
            ? item.includes
            : ["Brief créatif", "Prestataires sélectionnés", "Timeline jour J"]
        }
      />
      <div className="container-ela -mt-6 mb-14 flex justify-center">
        <Button asChild size="lg">
          <Link href={`/devis?event_id=${item.id}`}>
            Demander un devis pour cette formule
          </Link>
        </Button>
      </div>
    </div>
  );
}
