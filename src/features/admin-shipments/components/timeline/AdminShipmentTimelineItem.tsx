interface Props {
  label: string;

  active: boolean;
}

const ShipmentTimelineItem = ({
  label,
  active,
}: Props) => {
  return (
    <div className="flex items-center gap-3">

      <div
        className={`w-4 h-4 rounded-full ${
          active
            ? "bg-green-500"
            : "bg-gray-300"
        }`}
      />

      <p>{label}</p>

    </div>
  );
};

export default ShipmentTimelineItem;