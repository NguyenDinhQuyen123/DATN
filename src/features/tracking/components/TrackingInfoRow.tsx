import { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  label: string;
  value: React.ReactNode;
};

export default function TrackingInfoRow({
  icon: Icon,
  label,
  value,
}: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 px-6 py-5 transition hover:bg-red-50/30 md:grid-cols-[320px_1fr] md:items-center">
      
      {/* LABEL */}
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <Icon size={18} />
        </div>

        <span className="font-semibold text-gray-700">
          {label}
        </span>
      </div>

      {/* VALUE */}
      <div className="pl-[60px] text-[15px] font-medium leading-7 text-gray-800 md:pl-0">
        {value}
      </div>
    </div>
  );
}