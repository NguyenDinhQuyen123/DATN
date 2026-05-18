
import { PRIORITIES } from "../../constants/shipment.constant";

interface Props {
  priority: string;
}

const ShipmentPriorityBadge = ({
  priority,
}: Props) => {
  const current =
    PRIORITIES[
      priority as keyof typeof PRIORITIES
    ];

  if (!current) return null;

  return (
    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
      {current.label}
    </span>
  );
};

export default ShipmentPriorityBadge;