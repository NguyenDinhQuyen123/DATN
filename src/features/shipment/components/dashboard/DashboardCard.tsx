type Props = {
  title: string;
  value?: number | string;
  subValue?: string;
  color: string;
  icon: string;
};

export default function DashboardCard({
  title,
  value,
  subValue,
  color,
  icon,
}: Props) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${color} p-6 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl`}
    >
      {/* icon */}
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md text-2xl">
        {icon}
      </div>

      {/* title */}
      <h3 className="text-xl font-semibold tracking-wide">
        {title}
      </h3>

      {/* stats */}
      <div className="mt-6 space-y-4">
        {/* VALUE CHÍNH */}
        <div className="flex items-center justify-between rounded-xl bg-white/10 p-3">
          <div>
            <p className="text-xs text-white/70">Tổng</p>
            <p className="text-2xl font-bold">
              {value ?? 0}
            </p>
          </div>
          <span className="text-sm font-medium opacity-80">
            ĐH
          </span>
        </div>

        {/* SUB VALUE (COD / REVENUE) */}
        {subValue && (
          <div className="flex items-center justify-between rounded-xl bg-white/10 p-3">
            <div>
              <p className="text-xs text-white/70">
                Doanh thu COD
              </p>
              <p className="text-xl font-bold">
                {subValue}
              </p>
            </div>
            <span className="text-sm font-medium opacity-80">
              ₫
            </span>
          </div>
        )}
      </div>

      {/* glow effect */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
    </div>
  );
}