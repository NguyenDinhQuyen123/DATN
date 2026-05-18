

import {
  useEffect,
} from "react";

export const useShipmentRealtime =
  () => {
    useEffect(() => {
      const interval =
        setInterval(() => {
          console.log(
            "Realtime shipment update..."
          );
        }, 5000);

      return () =>
        clearInterval(
          interval
        );
    }, []);
  };