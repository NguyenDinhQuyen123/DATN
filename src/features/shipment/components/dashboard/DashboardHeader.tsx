export default function DashboardHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="h-4 w-4 rounded-full bg-red-500 animate-pulse" />

        <p className="text-xl font-semibold">
          Live: 21:32, 21/05/2026
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="rounded-lg border border-blue-500 bg-white px-5 py-2 font-semibold text-blue-500">
          Hôm nay
        </button>

        <button className="rounded-lg bg-blue-500 px-5 py-2 font-semibold text-white">
          7 ngày trước
        </button>

        <button className="rounded-lg border border-blue-500 bg-white px-5 py-2 font-semibold text-blue-500">
          30 ngày trước
        </button>

        <button className="rounded-lg border border-blue-500 bg-white px-5 py-2 font-semibold text-blue-500">
          Tùy chọn 📅
        </button>
      </div>
    </div>
  );
}