

import { Shipment } from "../types/shipment.type";

interface FilterParams {
  search: string;

  status: string;

  region: string;
}

export const useShipmentFilters =
  (
    shipments: Shipment[],
    filters: FilterParams
  ) => {
    return shipments.filter(
      (shipment) => {
        const matchSearch =
          shipment.id
            .toLowerCase()
            .includes(
              filters.search.toLowerCase()
            ) ||
          shipment.customer
            .toLowerCase()
            .includes(
              filters.search.toLowerCase()
            );

        const matchStatus =
          filters.status ===
            "ALL" ||
          shipment.status ===
            filters.status;

        const matchRegion =
          filters.region ===
            "ALL" ||
          shipment.region ===
            filters.region;

        return (
          matchSearch &&
          matchStatus &&
          matchRegion
        );
      }
    );
  };