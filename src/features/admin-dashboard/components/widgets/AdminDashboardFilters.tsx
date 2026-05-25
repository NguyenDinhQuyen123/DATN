
"use client";

interface Props {
  selectedRange: string;
  onChangeRange: (value: string) => void;
}

const DashboardFilters = ({
  selectedRange,
  onChangeRange,
}: Props) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-xl font-semibold">
          Analytics Overview
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Filter dashboard analytics
        </p>
      </div>

      <div className="flex items-center gap-3">
        <select
          value={selectedRange}
          onChange={(e) =>
            onChangeRange(e.target.value)
          }
          className="border border-gray-200 rounded-xl px-4 py-2 outline-none bg-white"
        >
          <option value="7days">
            Last 7 days
          </option>

          <option value="30days">
            Last 30 days
          </option>

          <option value="12months">
            Last 12 months
          </option>
        </select>

        <button className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-90 transition">
          Apply
        </button>
      </div>
    </div>
  );
};

export default DashboardFilters;