import { calcShippingFee } from "@/src/utils/shipping";
import { getDeadline } from "@/src/utils/deadline";
import { Service } from "@/src/types/shipment";

type Props = {
  serviceType?: Service;
  weightKg?: number;
  distance?: number;
  packageCount?: number;
  cargoType?: "GOODS" | "DOCUMENT" | "FRESH";
  declaredValue?: number;
  isDeclared?: boolean;
};

export default function ExtraServices({
  serviceType = "EXPRESS",
  weightKg = 0,
  distance = 0,
  packageCount = 1,
  cargoType = "GOODS",
  declaredValue = 0,
  isDeclared = false,
}: Props) {

  const formatMoney = (v: number) =>
    v.toLocaleString("vi-VN");

  const totalFee = calcShippingFee({
    service: serviceType,
    weight: weightKg,
    distance,
    packageCount,
    cargoType,
    declaredValue,
    isDeclared,
  });

  const deliveryDeadlineHours =
    distance > 0 ? getDeadline(serviceType, distance) : null;

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm space-y-3">
      <div className="flex justify-between">
        <span>Phí vận chuyển</span>
        <b>{formatMoney(totalFee)} VND</b>
      </div>

      <div className="flex justify-between">
        <span>Thời gian giao</span>
        <b>
          {deliveryDeadlineHours
            ? `${deliveryDeadlineHours} giờ`
            : "Chưa xác định"}
        </b>
      </div>
    </div>
  );
}