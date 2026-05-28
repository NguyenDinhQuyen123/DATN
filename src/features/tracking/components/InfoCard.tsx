type Props = {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  sub: string;
};

export default function InfoCard({
  icon,
  title,
  value,
  sub,
}: Props) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-gray-50 p-6 transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
        {icon}
      </div>

      <p className="text-sm text-gray-500">
        {title}
      </p>

      <h3 className="mt-2 text-xl font-bold text-gray-800">
        {value}
      </h3>

      <p className="mt-2 text-sm text-gray-500">
        {sub}
      </p>
    </div>
  );
}