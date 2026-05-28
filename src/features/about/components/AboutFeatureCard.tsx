type Props = {
  icon: string;
  title: string;
  description: string;
};

export default function AboutFeatureCard({
  icon,
  title,
  description,
}: Props) {
  return (
    <div className="group rounded-3xl bg-white p-8 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
        <img
          src={icon}
          alt={title}
          className="h-14 w-14 object-contain"
        />
      </div>

      <h3 className="mt-6 text-2xl font-roboto font-bold uppercase text-red-600">
        {title}
      </h3>

      <p className="mt-4 text-base leading-7 text-gray-600">
        {description}
      </p>
    </div>
  );
}