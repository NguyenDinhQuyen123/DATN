import { Shipment } from "../types/shipment.type";

export const calculateShipmentKpi = (
  shipments: Shipment[]
) => {
  const total = shipments.length;

  const delivering =
    shipments.filter((s) =>
      [
        "IN_TRANSIT",
        "OUT_FOR_DELIVERY",
      ].includes(s.status)
    ).length;

  const delivered =
    shipments.filter(
      (s) => s.status === "DELIVERED"
    ).length;

  const failed =
    shipments.filter((s) =>
      [
        "FAILED",
        "RETURNED",
        "CANCELLED",
      ].includes(s.status)
    ).length;

  const successRate = total
    ? Math.round(
        (delivered / total) * 100
      )
    : 0;

  return {
    total,

    delivering,

    delivered,

    failed,

    successRate,
  };
};