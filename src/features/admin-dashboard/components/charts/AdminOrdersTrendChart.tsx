import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  data: {
    label: string;
    total: number;
  }[];
}

const OrdersTrendChart = ({ data }: Props) => {
  return (
    <div className="bg-white rounded-2xl border p-5">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">
          Order Trends
        </h2>

        <select className="border rounded-lg px-3 py-2 text-sm">
          <option>7 ngày</option>
          <option>30 ngày</option>
          <option>12 tháng</option>
        </select>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="label" />
          <Tooltip />
          <Bar dataKey="total" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default OrdersTrendChart;