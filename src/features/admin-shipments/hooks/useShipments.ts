

// import {
//   useEffect,
//   useState,
// } from "react";

// import { Shipment } from "../types/shipment.type";

// import { shipmentService } from "../services/shipment.service";

// export const useShipments =
//   () => {
//     const [
//       shipments,
//       setShipments,
//     ] = useState<
//       Shipment[]
//     >([]);

//     const [loading, setLoading] =
//       useState(true);

//     const fetchShipments =
//       async () => {
//         try {
//           const response =
//             await shipmentService.getShipments();

//           setShipments(
//             response.data
//           );
//         } catch (error) {
//           console.error(
//             "Failed to fetch shipments",
//             error
//           );
//         } finally {
//           setLoading(false);
//         }
//       };

//     useEffect(() => {
//       fetchShipments();
//     }, []);

//     return {
//       shipments,

//       loading,

//       refetch:
//         fetchShipments,
//     };
//   };