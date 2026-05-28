"use client";

import {
  Package,
  Truck,
  User,
  Wallet,
} from "lucide-react";

import InfoCard from "./InfoCard";
import { Shipment } from "../../shipment/types/shipment.type";

type Props = {
  shipment: Shipment;
};

export default function TrackingStatusCard({
  shipment,
}: Props) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-sm">
      <div className="flex flex-col gap-6 border-b px-8 py-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Truck
              size={30}
              className="text-red-600"
            />

            <h2 className="text-3xl font-bold text-gray-800">
              {shipment.trackingCode}
            </h2>
          </div>

          <p className="mt-3 text-gray-500">
            Theo dõi trạng thái vận chuyển đơn
            hàng theo thời gian thực
          </p>
        </div>

        <div className="rounded-full bg-green-100 px-6 py-3 text-sm font-semibold text-green-700">
          {shipment.status}
        </div>
      </div>

      <div className="grid gap-6 p-8 md:grid-cols-2 xl:grid-cols-4">
        <InfoCard
          icon={<User size={22} />}
          title="Người gửi"
          value={shipment.senderName}
          sub={shipment.senderPhone}
        />

        <InfoCard
          icon={<User size={22} />}
          title="Người nhận"
          value={shipment.receiverName}
          sub={shipment.receiverPhone}
        />

        <InfoCard
          icon={<Package size={22} />}
          title="Sản phẩm"
          value={shipment.productName}
          sub={shipment.productType}
        />

        <InfoCard
          icon={<Wallet size={22} />}
          title="Tổng phí"
          value={shipment.totalFee ?? 0}
          sub="Thanh toán vận chuyển"
        />
      </div>
    </div>
  );
}