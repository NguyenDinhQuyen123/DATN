const ShipmentTableSkeleton =
  () => {
    return (
      <div className="animate-pulse space-y-3">

        {Array.from({
          length: 5,
        }).map((_, index) => (
          <div
            key={index}
            className="h-12 bg-gray-200 rounded-lg"
          />
        ))}

      </div>
    );
  };

export default ShipmentTableSkeleton;