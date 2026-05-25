import { formatRevenue } from "../../utils/formatRevenue";

interface Props {
  revenue: number;
  growth: number;
}

const DashboardRevenueCard = ({
  revenue,
  growth,
}: Props) => {
  const isPositive = growth >= 0;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">
            Revenue
          </p>

          <h2 className="text-3xl font-bold mt-3">
            {formatRevenue(revenue)}
          </h2>
        </div>

        <div
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            isPositive
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {isPositive ? "↑" : "↓"} {Math.abs(growth)}%
        </div>
      </div>

      <p className="text-sm text-gray-400 mt-5">
        Revenue compared to previous month
      </p>
    </div>
  );
};

export default DashboardRevenueCard;