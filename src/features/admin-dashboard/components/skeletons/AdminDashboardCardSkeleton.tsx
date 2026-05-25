const DashboardCardSkeleton = () => {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm animate-pulse">
      <div className="flex items-start justify-between">
        <div className="w-full">
          <div className="h-4 w-28 bg-gray-200 rounded" />

          <div className="h-10 w-32 bg-gray-200 rounded mt-4" />
        </div>

        <div className="h-8 w-16 bg-gray-200 rounded-full" />
      </div>

      <div className="h-4 w-40 bg-gray-200 rounded mt-6" />
    </div>
  );
};

export default DashboardCardSkeleton;