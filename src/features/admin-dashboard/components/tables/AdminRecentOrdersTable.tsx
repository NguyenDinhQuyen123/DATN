interface RecentOrder {
  id: number;
  trackingCode: string;
  customerName: string;
  destination: string;
  status: string;
  createdAt: string;
}

interface Props {
  data: RecentOrder[];
}

const getStatusStyle = (status: string) => {
  switch (status) {
    case "DELIVERED":
      return "bg-green-100 text-green-600";

    case "SHIPPING":
      return "bg-blue-100 text-blue-600";

    case "PENDING":
      return "bg-yellow-100 text-yellow-600";

    case "FAILED":
      return "bg-red-100 text-red-600";

    default:
      return "bg-gray-100 text-gray-600";
  }
};

const RecentOrdersTable = ({ data }: Props) => {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">
            Recent Orders
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Latest shipment activities
          </p>
        </div>

        <button className="border rounded-xl px-4 py-2 text-sm hover:bg-gray-50 transition">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b text-left">
              <th className="pb-4 text-sm text-gray-500">
                Tracking ID
              </th>

              <th className="pb-4 text-sm text-gray-500">
                Customer
              </th>

              <th className="pb-4 text-sm text-gray-500">
                Destination
              </th>

              <th className="pb-4 text-sm text-gray-500">
                Status
              </th>

              <th className="pb-4 text-sm text-gray-500">
                Created At
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map((order) => (
              <tr
                key={order.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="py-5 font-semibold text-blue-600">
                  {order.trackingCode}
                </td>

                <td className="py-5">
                  {order.customerName}
                </td>

                <td className="py-5">
                  {order.destination}
                </td>

                <td className="py-5">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>

                <td className="py-5 text-gray-500">
                  {order.createdAt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrdersTable;