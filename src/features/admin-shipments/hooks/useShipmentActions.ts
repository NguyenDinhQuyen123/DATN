

// import { shipmentService } from "../services/shipment.service";

// export const useShipmentActions =
//   () => {
//     const updateStatus =
//       async (
//         id: string,
//         status: string
//       ) => {
//         try {
//           await shipmentService.updateShipmentStatus(
//             id,
//             status
//           );
//         } catch (error) {
//           console.error(
//             error
//           );
//         }
//       };

//     const assignShipper =
//       async (
//         id: string,
//         shipperId: string
//       ) => {
//         try {
//           await shipmentService.assignShipper(
//             id,
//             shipperId
//           );
//         } catch (error) {
//           console.error(
//             error
//           );
//         }
//       };

//     const cancelShipment =
//       async (
//         id: string
//       ) => {
//         try {
//           await shipmentService.cancelShipment(
//             id
//           );
//         } catch (error) {
//           console.error(
//             error
//           );
//         }
//       };

//     return {
//       updateStatus,

//       assignShipper,

//       cancelShipment,
//     };
//   };