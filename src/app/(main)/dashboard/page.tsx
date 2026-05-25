// "use client";

// import Sidebar from "@/src/shared/components/layout/dashboard-sidebar";
// import { BarChart2, Package, DollarSign, Users } from "lucide-react";

// export default function DashboardPage() {
//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main content */}
//       <div className="flex-1 p-6 overflow-auto">
//         {/* Header */}
//         <div className="mb-6">
//           <h1 className="text-2xl font-bold text-gray-800">
//             Dashboard Tổng Quan
//           </h1>
//           <p className="text-gray-500 text-sm">
//             Quản lý hệ thống, đơn hàng và doanh thu
//           </p>
//         </div>

//         {/* Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//           {/* Card 1 */}
//           <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
//             <div className="p-3 bg-blue-100 rounded-lg">
//               <BarChart2 className="text-blue-600" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-500">Doanh thu</p>
//               <p className="text-xl font-bold">120,000,000đ</p>
//             </div>
//           </div>

//           {/* Card 2 */}
//           <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
//             <div className="p-3 bg-green-100 rounded-lg">
//               <Package className="text-green-600" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-500">Đơn hàng</p>
//               <p className="text-xl font-bold">1,245</p>
//             </div>
//           </div>

//           {/* Card 3 */}
//           <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
//             <div className="p-3 bg-yellow-100 rounded-lg">
//               <DollarSign className="text-yellow-600" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-500">Lợi nhuận</p>
//               <p className="text-xl font-bold">45,000,000đ</p>
//             </div>
//           </div>

//           {/* Card 4 */}
//           <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
//             <div className="p-3 bg-purple-100 rounded-lg">
//               <Users className="text-purple-600" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-500">Khách hàng</p>
//               <p className="text-xl font-bold">3,210</p>
//             </div>
//           </div>
//         </div>

//         {/* Chart placeholder */}
//         <div className="mt-6 bg-white rounded-xl shadow p-6 h-[300px] flex items-center justify-center text-gray-400">
//           Biểu đồ doanh thu (chart ở đây)
//         </div>
//       </div>
//     </div>
//   );
// }

import DashboardPage from "../../../features/shipment/pages/DashboardPage";

export default function Page() {
  return <DashboardPage />;
}