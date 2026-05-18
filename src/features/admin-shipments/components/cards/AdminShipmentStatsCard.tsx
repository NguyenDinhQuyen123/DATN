
interface Props {
  title: string;

  value: string | number;
}

const ShipmentStatsCard = ({
  title,
  value,
}: Props) => {
  return (
    <div className="bg-white border rounded-xl p-5">

      <p className="text-sm text-gray-500 mb-2">
        {title}
      </p>

      <h2 className="text-3xl font-semibold">
        {value}
      </h2>

    </div>
  );
};

export default ShipmentStatsCard;