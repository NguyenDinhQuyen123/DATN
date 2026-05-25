
"use client";

interface Props {
  adminName?: string;
}

const DashboardHeader = ({
  adminName = "Admin",
}: Props) => {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Logistics Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Monitor shipments, analytics and
          operational performance
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="border border-gray-200 rounded-xl px-4 py-2 hover:bg-gray-50 transition">
          Export Report
        </button>

        <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl px-4 py-2 shadow-sm">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
            A
          </div>

          <div>
            <p className="font-medium text-sm">
              {adminName}
            </p>

            <p className="text-xs text-gray-400">
              Super Admin
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;