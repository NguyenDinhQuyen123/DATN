
interface Props {
  label: string;

  total: number;
}

const ShipmentStatusCard = ({
  label,
  total,
}: Props) => {
  return (
    <div className="bg-white border rounded-xl p-4">

      <p className="text-sm text-gray-500">
        {label}
      </p>

      <h3 className="text-2xl font-semibold mt-2">
        {total}
      </h3>

    </div>
  );
};

export default ShipmentStatusCard;