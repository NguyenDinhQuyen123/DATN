
import DashboardGrowthCard from "../analytics/AdminDashboardGrowthCard";
import DashboardRevenueCard from "../analytics/AdminDashboardRevenueCard";
import DashboardSuccessRateCard from "../analytics/AdminDashboardSuccessRateCard";
import DashboardFailedRateCard from "../analytics/AdminDashboardFailedRateCard";

interface Props {
  overview: {
    totalOrders: number;
    orderGrowth: number;

    totalRevenue: number;
    revenueGrowth: number;

    successRate: number;
    failedRate: number;
    overdueOrders: number;
  };
}

const DashboardOverview = ({
  overview,
}: Props) => {
  return (
    <div className="grid grid-cols-4 gap-5 mb-6">
      <DashboardGrowthCard
        title="Total Orders"
        value={overview.totalOrders}
        growth={overview.orderGrowth}
        description="Compared to previous period"
      />

      <DashboardRevenueCard
        revenue={overview.totalRevenue}
        growth={overview.revenueGrowth}
      />

      <DashboardSuccessRateCard
        successRate={overview.successRate}
        growth={overview.orderGrowth}
      />

      <DashboardFailedRateCard
        failedRate={overview.failedRate}
        growth={-overview.orderGrowth}
      />
    </div>
  );
};

export default DashboardOverview;
