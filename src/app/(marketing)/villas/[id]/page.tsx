import { notFound } from "next/navigation";
import { DetailShell } from "@/components/catalog/detail-shell";
import { formatXof } from "@/lib/currency";
import { getVilla } from "@/services/villaApi";

type Props = { params: Promise<{ id: string }> };

export default async function VillaDetailPage({ params }: Props) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) notFound();

  let data: Awaited<ReturnType<typeof getVilla>>;
  try {
    data = await getVilla(numericId);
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
    <DetailShell
      serviceType="villa"
      id={item.id}
      title={item.title}
      location={item.location}
      priceLabel={`${formatXof(item.pricePerNight)} / nuit`}
      description={item.description}
      images={images}
      isDemo={isDemo}
      badge="Sélection ELA"
      catalogHref="/villas"
      catalogLabel="Toutes les villas"
      highlights={[
        item.bedrooms != null ? `${item.bedrooms} chambres` : "Chambres premium",
        item.capacity != null ? `Jusqu'à ${item.capacity} voyageurs` : "Capacité flexible",
        "Conciergerie dédiée",
        "Check-in assisté",
      ]}
      facilities={item.amenities}
    />
  );
}
