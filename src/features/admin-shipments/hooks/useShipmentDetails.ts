// features/admin-shipments/hooks/useShipmentDetails.ts

import {
  useEffect,
  useState,
} from "react";

import { Shipment } from "../types/shipment.type";

// import { shipmentService } from "../services/shipment.service";

export const useShipmentDetails =
  (id?: string) => {
    const [
      shipment,
      setShipment,
    ] =
      useState<Shipment | null>(
        null
      );

    const [loading, setLoading] =
      useState(true);

    const fetchShipment =
      async () => {
        if (!id) return;

        // try {
        //   const response =
        //     await shipmentService.getShipmentDetails(
        //       id
        //     );

        //   setShipment(
        //     response.data
        //   );
        // } catch (error) {
        //   console.error(
        //     "Failed to fetch shipment",
        //     error
        //   );
        // } finally {
        //   setLoading(false);
        }
      };

    // useEffect(() => {
    //   fetchShipment();
    // }, [id]);

    // return {
    //   shipment,

    //   loading,

    //   refetch:
    //     fetchShipment,
    // };
//   };