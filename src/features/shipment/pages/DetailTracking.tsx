"use client";

import { useParams } from "next/navigation";
import { useShipmentById } from "../hooks/useShipment";
import TrackingDetail from "../components/list-shipment/trackingDetail";

export default function TrackingDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const { data, isLoading, isError } = useShipmentById(id);

  if (isLoading) {
    return <div className="p-6">Đang tải dữ liệu...</div>;
  }

  if (isError || !data?.data) {
    return <div className="p-6 text-red-500">Lỗi tải đơn hàng</div>;
  }

  return <TrackingDetail shipment={data.data} />;
}