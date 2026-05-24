interface DelayedOrder {
  id: number;
  trackingCode: string;
  customerName: string;
  delayHours: number;
  region: string;
}

interface Props {
  data: DelayedOrder[];
}

const DelayedOrdersTable = ({ data }: Props) => {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">
            Delayed Orders
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Orders requiring immediate attention
          </p>
        </div>

        <button className="border rounded-xl px-4 py-2 text-sm hover:bg-gray-50 transition">
          Resolve
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b text-left">
              <th className="pb-4 text-sm text-gray-500">
                Tracking ID
              </th>

              <th className="pb-4 text-sm text-gray-500">
                Customer
              </th>

              <th className="pb-4 text-sm text-gray-500">
                Delay Hours
              </th>

              <th className="pb-4 text-sm text-gray-500">
                Region
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map((order) => (
              <tr
                key={order.id}
                className="border-b hover:bg-red-50 transition"
              >
                <td className="py-5 font-semibold text-red-500">
                  {order.trackingCode}
                </td>

                <td className="py-5">
                  {order.customerName}
                </td>

                <td className="py-5">
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">
                    {order.delayHours}h
                  </span>
                </td>

                <td className="py-5 text-gray-500">
                  {order.region}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DelayedOrdersTable;