import { STATUSES } from "../../constants/shipment.constant";

interface Props {
  value: string;

  onChange: (
    value: string
  ) => void;
}

const ShipmentStatusFilter = ({
  value,
  onChange,
}: Props) => {
  return (
    <select
      value={value}
      onChange={(e) =>
        onChange(
          e.target.value
        )
      }
      className="border rounded-lg px-4 py-2"
    >
      <option value="ALL">
        All Status
      </option>

      {Object.entries(
        STATUSES
      ).map(([key, item]) => (
        <option
          key={key}
          value={key}
        >
          {item.label}
        </option>
      ))}
    </select>
  );
};

export default ShipmentStatusFilter;