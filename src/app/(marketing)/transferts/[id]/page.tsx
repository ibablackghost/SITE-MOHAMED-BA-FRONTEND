import { notFound } from "next/navigation";
import { DetailShell } from "@/components/catalog/detail-shell";
import { formatXof } from "@/lib/currency";
import { getTransfer } from "@/services/transferApi";

type Props = { params: Promise<{ id: string }> };

export default async function TransferDetailPage({ params }: Props) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) notFound();

  let data: Awaited<ReturnType<typeof getTransfer>>;
  try {
    data = await getTransfer(numericId);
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
      serviceType="transfer"
      id={item.id}
      title={item.title}
      location={item.category}
      priceLabel={`À partir de ${formatXof(item.priceFrom)}`}
      description={item.description}
      images={images}
      isDemo={isDemo}
      badge="Transfert VIP"
      catalogHref="/transferts"
      catalogLabel="Tous les transferts"
      highlights={[
        item.vehicleType ? `Véhicule ${item.vehicleType}` : "Véhicule premium",
        item.maxPassengers != null
          ? `Jusqu'à ${item.maxPassengers} passagers`
          : "Capacité adaptée",
        "Suivi de vol",
        "Accueil personnalisé",
      ]}
      facilities={[
        "Eau & Wi-Fi",
        "Aide aux bagages",
        "Chauffeur privé",
        "Facturation entreprise",
      ]}
    />
  );
}
