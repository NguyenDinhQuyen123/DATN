// import { useEffect, useState } from "react";
// // import { dashboardService } from "../services/dashboard.service";
// import { DashboardOverview } from "../types/dashboard.type";

// export const useDashboard = () => {

//   const [loading, setLoading] = useState(true);
//   const [overview, setOverview] =  useState<DashboardOverview | null>(null);
//   const [orderTrends, setOrderTrends] = useState([]);
//   const [deliveryStatus, setDeliveryStatus] = useState(null);
//   const [topShippers, setTopShippers] = useState([]);
 

//   const fetchDashboard = async () => {
//     try {
//       setLoading(true);

//       const [
//         overviewRes,
//         trendRes,
//         deliveryRes,
//         shipperRes,
//         alertRes,
//       ] = await Promise.all([
//         dashboardService.getOverview(),
//         dashboardService.getOrderTrends(),
//         dashboardService.getDeliveryStatus(),
//         dashboardService.getTopShippers(),
        
//       ]);

//       setOverview(overviewRes.data);
//       setOrderTrends(trendRes.data);
//       setDeliveryStatus(deliveryRes.data);
//       setTopShippers(shipperRes.data);
      
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDashboard();
//   }, []);

//   return {
//     loading,
//     overview,
//     orderTrends,
//     deliveryStatus,
//     topShippers,
    
//     refetch: fetchDashboard,
//   };
// };