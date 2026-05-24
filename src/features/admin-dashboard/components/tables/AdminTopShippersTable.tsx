interface TopShipperItem {
  id: string | number;
  name: string;
  completedOrders: number;
  successRate: number;
}

interface Props {
  data: TopShipperItem[];
}

const TopShippersTable = ({ data }: Props) => {
  return (
    <div className="bg-white rounded-2xl border p-5">
      <h2 className="text-xl font-semibold mb-5">
        Top Drivers
      </h2>

      {data.length === 0 ? (
        <p className="text-sm text-gray-400 py-8 text-center">
          No driver data available
        </p>
      ) : (
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="pb-3">Driver</th>
              <th className="pb-3">Orders</th>
              <th className="pb-3">Success Rate</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="py-4">{item.name}</td>

                <td>{item.completedOrders}</td>

                <td>
                  <span className="text-green-600 font-medium">
                    {item.successRate}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TopShippersTable;
