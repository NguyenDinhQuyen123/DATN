interface Props {
  failedRate: number;
  growth: number;
}

const DashboardFailedRateCard = ({
  failedRate,
  growth,
}: Props) => {
  const isPositive = growth < 0;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">
            Failed Delivery Rate
          </p>

          <h2 className="text-3xl font-bold mt-3">
            {failedRate}%
          </h2>
        </div>

        <div
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            isPositive
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {growth < 0 ? "↓" : "↑"}{" "}
          {Math.abs(growth)}%
        </div>
      </div>

      <div className="w-full bg-gray-100 h-3 rounded-full mt-5 overflow-hidden">
        <div
          className="h-full bg-red-500 rounded-full"
          style={{ width: `${failedRate}%` }}
        />
      </div>

      <p className="text-sm text-gray-400 mt-3">
        Returned or failed shipments
      </p>
    </div>
  );
};

export default DashboardFailedRateCard;