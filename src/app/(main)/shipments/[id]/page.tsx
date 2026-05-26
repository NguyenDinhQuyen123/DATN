
import ShipmentDetail from "@/src/features/shipment/pages/ShipmentDetailPage";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ShipmentDetailPage({ params }: Props) {
  const { id } = await params;

  return <ShipmentDetail id={id} />;
}