
// import api from "@/src/shared/lib/api";

// export const shipmentService = {
//   getShipments: async () => {
//     return await apiClient.get(
//       "/shipments"
//     );
//   },

//   getShipmentDetails: async (
//     id: string
//   ) => {
//     return await apiClient.get(
//       `/shipments/${id}`
//     );
//   },

//   createShipment: async (
//     payload: any
//   ) => {
//     return await apiClient.post(
//       "/shipments",
//       payload
//     );
//   },

//   updateShipmentStatus: async (
//     id: string,
//     status: string
//   ) => {
//     return await apiClient.patch(
//       `/shipments/${id}/status`,
//       {
//         status,
//       }
//     );
//   },

//   assignShipper: async (
//     id: string,
//     shipperId: string
//   ) => {
//     return await apiClient.patch(
//       `/shipments/${id}/assign`,
//       {
//         shipperId,
//       }
//     );
//   },

//   cancelShipment: async (
//     id: string
//   ) => {
//     return await apiClient.patch(
//       `/shipments/${id}/cancel`
//     );
//   },

//   returnShipment: async (
//     id: string
//   ) => {
//     return await apiClient.patch(
//       `/shipments/${id}/return`
//     );
//   },
// };