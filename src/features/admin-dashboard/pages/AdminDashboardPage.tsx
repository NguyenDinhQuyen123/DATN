"use client";

import { useDashboard } from "../hooks/useDashboard";
import DashboardOverview from "../components/widgets/AdminDashboardOverview";
import DashboardFilters from "../components/widgets/AdminDashboardFilters";
import RevenueTrendChart from "../components/charts/AdminRevenueTrendChart";
// import OrdersTrendChart from "../components/charts/AdminOrdersTrendChart";
// import DeliveryStatusChart from "../components/charts/AdminDeliveryStatusChart";
// import TopShippersTable from "../components/tables/AdminTopShippersTable";
import RecentOrdersTable from "../components/tables/AdminRecentOrdersTable";
// import DelayedOrdersTable from "../components/tables/AdminDelayedOrdersTable";
import AdminDashboardCardSkeleton from "../components/skeletons/AdminDashboardCardSkeleton";

const DashboardPage = () => {
  const {
    loading,
    error,
    overview,
    revenueTrend,
    // orderTrend,
    // deliveryStatus,
    // topDrivers,
    recentOrders,
    // delayedOrders,
    selectedRange,
    setSelectedRange,
    refetch,
  } = useDashboard();

  if (error) {
    return (
      <div className="p-6 bg-[#f7f8fc] min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-2xl border border-red-200 p-6 max-w-md text-center shadow-sm">
          <div className="text-red-500 text-4xl mb-3">⚠</div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Failed to load dashboard</h2>
          <p className="text-sm text-gray-500 mb-4">{error}</p>
          <button
            onClick={refetch}
            className="bg-black text-white px-5 py-2 rounded-xl text-sm hover:opacity-90 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (loading || !overview) {
    return (
      <div className="p-6 bg-[#f7f8fc] min-h-screen">
        <div className="grid grid-cols-4 gap-5 mb-6">
          {[...Array(4)].map((_, i) => (
            <AdminDashboardCardSkeleton key={i} />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-6 mb-6">
          <AdminDashboardCardSkeleton />
          <AdminDashboardCardSkeleton />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <AdminDashboardCardSkeleton />
          <AdminDashboardCardSkeleton />
        </div>
      </div>
    );
  }

  // const topShippersMapped = topDrivers.map((d) => ({
  //   id:   d.driverId,
  //   name: d.driverName,
  //   completedOrders: d.shipmentCount,
  //   successRate: d.codRemitted ?? 0,
  // }));

  return (
    <div className="p-6 bg-[#f7f8fc] min-h-screen">
      {/* Filters */}
      <DashboardFilters
        selectedRange={selectedRange}
        onChangeRange={(val) => setSelectedRange(val as typeof selectedRange)}
      />

      {/* KPI Cards */}
      <DashboardOverview overview={overview} />

     {/* Charts Row - tạm comment chờ API */}
      {/* <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2">
          <OrdersTrendChart data={orderTrend} />
        </div>
        <DeliveryStatusChart data={deliveryStatus} />
      </div> */}

      {/* Revenue Chart */}
      {revenueTrend.length > 0 && (
        <div className="mb-6">
          <RevenueTrendChart data={revenueTrend} />
        </div>
      )}

      {/* Tables Row */}
      {/* <div className="grid grid-cols-2 gap-6"> */}
        {/* <TopShippersTable data={topShippersMapped} /> */}
        {/* <DelayedOrdersTable data={delayedOrders} />
      </div> */}

      <RecentOrdersTable data={recentOrders} />
    </div>
  );
};

export default DashboardPage;
