import { create } from "zustand";

import { Shipment } from "../types/shipment.type";

interface ShipmentStore {
  selectedShipment:
    | Shipment
    | null;

  setSelectedShipment: (
    shipment: Shipment | null
  ) => void;

  filters: {
    search: string;

    status: string;

    region: string;
  };

  setFilters: (
    filters: Partial<
      ShipmentStore["filters"]
    >
  ) => void;
}

export const useShipmentStore =
  create<ShipmentStore>(
    (set) => ({
      selectedShipment: null,

      setSelectedShipment: (
        shipment
      ) =>
        set({
          selectedShipment:
            shipment,
        }),

      filters: {
        search: "",

        status: "ALL",

        region: "ALL",
      },

      setFilters: (
        filters
      ) =>
        set((state) => ({
          filters: {
            ...state.filters,

            ...filters,
          },
        })),
    })
  );