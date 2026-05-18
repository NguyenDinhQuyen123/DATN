interface Props {
  value: string;

  onChange: (
    value: string
  ) => void;
}

const ShipmentSearch = ({
  value,
  onChange,
}: Props) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) =>
        onChange(
          e.target.value
        )
      }
      placeholder="Search shipment..."
      className="border rounded-lg px-4 py-2 w-full"
    />
  );
};

export default ShipmentSearch;