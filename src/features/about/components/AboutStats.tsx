const stats = [
  {
    value: "500K+",
    label: "Đơn hàng mỗi tháng",
  },
  {
    value: "63",
    label: "Tỉnh thành hoạt động",
  },
  {
    value: "2000+",
    label: "Nhân viên vận hành",
  },
  {
    value: "24/7",
    label: "Hỗ trợ khách hàng",
  },
];

export default function AboutStats() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-3xl border border-gray-100 bg-[#fafafa] p-10 text-center shadow-md"
          >
            <h3 className="text-5xl font-bold font-roboto text-red-600">
              {item.value}
            </h3>

            <p className="mt-4 text-lg font-medium text-gray-600">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}