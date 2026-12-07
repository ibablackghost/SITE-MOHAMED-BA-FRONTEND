import { notFound } from "next/navigation";
import { DetailShell } from "@/components/catalog/detail-shell";
import { formatXof } from "@/lib/currency";
import { getCar } from "@/services/carApi";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  try {
    const { item } = await getCar(Number(id));
    return { title: item.title };
  } catch {
    return { title: "Véhicule" };
  }
}

export default async function VoitureDetailPage({ params }: Props) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) notFound();

  let data: Awaited<ReturnType<typeof getCar>>;
  try {
    data = await getCar(numericId);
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
      serviceType="car"
      id={item.id}
      title={item.title}
      location={[item.brand, item.category].filter(Boolean).join(" · ") || "Location premium"}
      priceLabel={`${formatXof(item.pricePerDay)} / jour`}
      description={item.description}
      images={images}
      isDemo={isDemo}
      badge="Best seller"
      catalogHref="/voitures"
      catalogLabel="Toutes les voitures"
      highlights={[
        item.transmission ? `Transmission ${item.transmission}` : "Conduite confort",
        item.withDriverAvailable === false ? "Sans chauffeur" : "Avec ou sans chauffeur",
        "Assurance & assistance",
        "Livraison possible",
      ]}
      facilities={[
        "Climatisation",
        "GPS",
        "Wi-Fi embarqué (selon véhicule)",
        "Chauffeur bilingue sur demande",
      ]}
    />
  );
}
