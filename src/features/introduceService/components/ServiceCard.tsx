import { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
};

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  image,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-[32px] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative h-[260px] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <div className="absolute bottom-6 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-red-600 shadow-lg">
          <Icon size={30} />
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-2xl font-bold text-gray-900">
          {title}
        </h3>

        <p className="mt-4 leading-8 text-gray-500">
          {description}
        </p>
      </div>
    </div>
  );
}