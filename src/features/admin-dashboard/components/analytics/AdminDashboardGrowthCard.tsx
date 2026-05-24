interface Props {
  title: string;
  value: number | string;
  growth: number;
  description: string;
}

const DashboardGrowthCard = ({
  title,
  value,
  growth,
  description,
}: Props) => {
  const isPositive = growth >= 0;

  return (
    <div className="bg-white border rounded-2xl p-5 shadow-sm">
      <p className="text-sm text-gray-500">
        {title}
      </p>

      <div className="mt-3 flex items-end gap-3">
        <h2 className="text-4xl font-bold">
          {value}
        </h2>

        <span
          className={`text-sm font-medium ${
            isPositive
              ? "text-green-500"
              : "text-red-500"
          }`}
        >
          {isPositive ? "↑" : "↓"}
          {Math.abs(growth)}%
        </span>
      </div>

      <p className="text-sm text-gray-400 mt-2">
        {description}
      </p>
    </div>
  );
};

export default DashboardGrowthCard;