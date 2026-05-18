import { REGIONS } from "../../constants/shipment.constant";

interface Props {
  value: string;

  onChange: (
    value: string
  ) => void;
}

const ShipmentRegionFilter = ({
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
        All Regions
      </option>

      {REGIONS.map(
        (region) => (
          <option
            key={region}
            value={region}
          >
            {region}
          </option>
        )
      )}
    </select>
  );
};

export default ShipmentRegionFilter;