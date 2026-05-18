
import { STATUSES } from "../../constants/shipment.constant";

interface Props {
  status: string;
}

const ShipmentStatusBadge = ({
  status,
}: Props) => {
  const current =
    STATUSES[
      status as keyof typeof STATUSES
    ];

  if (!current) return null;

  return (
    <span
      className="px-3 py-1 rounded-full text-xs font-medium"
      style={{
        background:
          current.bg,

        color:
          current.text,
      }}
    >
      {current.label}
    </span>
  );
};

export default ShipmentStatusBadge;