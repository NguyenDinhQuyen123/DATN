interface Props {
  title: string;

  value: string | number;
}

const ShipmentPerformanceCard = ({
  title,
  value,
}: Props) => {
  return (
    <div className="bg-white border rounded-xl p-5">

      <p className="text-sm text-gray-500">
        {title}
      </p>

      <h2 className="text-3xl font-semibold mt-2">
        {value}
      </h2>

    </div>
  );
};

export default ShipmentPerformanceCard;