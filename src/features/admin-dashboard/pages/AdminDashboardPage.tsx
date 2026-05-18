import DashboardGrowthCard from "../components/analytics/AdminDashboardGrowthCard";
import OrdersTrendChart from "../components/charts/AdminOrdersTrendChart";
import TopShippersTable from "../components/tables/AdminTopShippersTable";
// import { useDashboard } from "../hooks/useDashboard";

const DashboardPage = () => {
  // const {
  //   loading,
  //   overview,
  //   orderTrends,
  //   topShippers,
  // } = useDashboard();

  // if (loading || !overview) {
  //   return <div>Loading dashboard...</div>;
  // }

  return (
    <div className="p-6 bg-[#f7f8fc] min-h-screen">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-5 mb-6">
        <DashboardGrowthCard
          title="Total Orders"
          value={24}
          growth={4}
          description="Compared to last month"
        />

        <DashboardGrowthCard
          title="Revenue"
          value={15000}
          growth={8}
          description="Revenue performance"
        />

        <DashboardGrowthCard
          title="Success Rate"
          value="92%"     
          growth={4}
          description="Delivery success improvement"
        />

        <DashboardGrowthCard
          title="Overdue Orders"
          value={2}
          growth={-3}
          description="Late delivery monitoring"
        />
      </div>

      {/* Charts */}
      {/* <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2">
          <OrdersTrendChart data={orderTrends} />
        </div>
      </div> */}

      {/* Tables */}
      <div className="grid grid-cols-2 gap-6">
        {/* <TopShippersTable data={topShippers} /> */}
      </div>
    </div>
  );
};

export default DashboardPage;