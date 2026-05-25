import AdminShipmentDetailPage from "@/src/features/admin-shipments/pages/AdminShipmentDetailPage";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <AdminShipmentDetailPage shipmentId={id} />;
}
