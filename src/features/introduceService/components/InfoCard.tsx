import { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function InfoCard({
  icon: Icon,
  title,
  description,
}: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
      <Icon className="mb-3 text-red-400" size={28} />

      <h3 className="font-bold">{title}</h3>

      <p className="mt-2 text-sm text-gray-300">
        {description}
      </p>
    </div>
  );
}