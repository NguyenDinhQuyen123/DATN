import {
  MapPin,
  Package,
  User,
  Phone,
  Truck,
  Wallet,
  Calendar,
  StickyNote,
  Scale,
} from "lucide-react";

import { Shipment } from "../../shipment/types/shipment.type";

type Props = {
  shipment: Shipment;
};

export default function TrackingInfoTable({
  shipment,
}: Props) {
  const rows = [
    {
      icon: <Package size={18} />,
      label: "Mã vận đơn",
      value: shipment.trackingCode,
    },
    {
      icon: <User size={18} />,
      label: "Người gửi",
      value: shipment.senderName,
    },
    {
      icon: <Phone size={18} />,
      label: "SĐT người gửi",
      value: shipment.senderPhone,
    },
    {
      icon: <MapPin size={18} />,
      label: "Địa chỉ gửi",
      value: shipment.senderAddress,
    },
    {
      icon: <User size={18} />,
      label: "Người nhận",
      value: shipment.receiverName,
    },
    {
      icon: <Phone size={18} />,
      label: "SĐT người nhận",
      value: shipment.receiverPhone,
    },
    {
      icon: <MapPin size={18} />,
      label: "Địa chỉ nhận",
      value: shipment.receiverAddress,
    },
    {
      icon: <Truck size={18} />,
      label: "Trạng thái",
      value: shipment.statusDisplayName,
    },
    {
      icon: <Scale size={18} />,
      label: "Khối lượng",
      value: `${shipment.weightKg} kg`,
    },
    {
      icon: <Wallet size={18} />,
      label: "Phí vận chuyển",
      value:
        shipment.shippingFee?.toLocaleString(
          "vi-VN"
        ) + " VNĐ",
    },
    {
      icon: <Wallet size={18} />,
      label: "Phí bảo hiểm",
      value:
        shipment.declaredValueFee?.toLocaleString(
          "vi-VN"
        ) + " VNĐ",
    },
    {
      icon: <Wallet size={18} />,
      label: "Tổng tiền",
      value:
        shipment.totalOrderValue?.toLocaleString(
          "vi-VN"
        ) + " VNĐ",
    },
    {
      icon: <Calendar size={18} />,
      label: "Ngày tạo",
      value: new Date(
        shipment.createdAt
      ).toLocaleString("vi-VN"),
    },
    {
      icon: <Calendar size={18} />,
      label: "Hạn giao",
      value: shipment.deliveryDeadline
        ? new Date(
            shipment.deliveryDeadline
          ).toLocaleString("vi-VN")
        : "--",
    },
    {
      icon: <StickyNote size={18} />,
      label: "Ghi chú",
      value: shipment.notes || "--",
    },
    {
      icon: <Truck size={18} />,
      label: "Tài xế giao",
      value:
        shipment.assignedTo ||
        "Chưa phân công",
    },
  ];

  const middle = Math.ceil(rows.length / 2);

  const leftRows = rows.slice(0, middle);
  const rightRows = rows.slice(middle);

  const renderRows = (data: typeof rows) =>
    data.map((item, index) => (
      <tr
        key={index}
        className="border-b border-gray-100 hover:bg-red-50/40"
      >
        <td className="w-[220px] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-100 text-red-600">
              {item.icon}
            </div>

            <span className="text-sm font-semibold text-gray-700">
              {item.label}
            </span>
          </div>
        </td>

        <td className="px-5 py-4">
          <div className="break-words text-sm font-medium text-gray-800">
            {item.value || "--"}
          </div>
        </td>
      </tr>
    ));

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b bg-gradient-to-r from-red-50 to-orange-50 px-6 py-5">
        <h2 className="text-xl font-bold text-gray-800">
          Thông tin chi tiết vận đơn
        </h2>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 gap-0 lg:grid-cols-2">
        {/* Left table */}
        <div className="overflow-x-auto lg:border-r border-gray-100">
          <table className="w-full">
            <tbody>{renderRows(leftRows)}</tbody>
          </table>
        </div>

        {/* Right table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <tbody>{renderRows(rightRows)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}