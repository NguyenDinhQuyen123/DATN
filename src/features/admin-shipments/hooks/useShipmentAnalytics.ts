import { Shipment } from "../types/shipment.type";

import { calculateShipmentKpi } from "../utils/shipmentAnalytics";

export const useShipmentAnalytics =
  (
    shipments: Shipment[]
  ) => {
    return calculateShipmentKpi(
      shipments
    );
  };