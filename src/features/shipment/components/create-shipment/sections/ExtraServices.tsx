"use client";

import { useMemo } from "react";

import { calcShippingFee } from "@/src/features/shipment/utils/shipping";
import { getDeadline } from "@/src/features/shipment/utils/deline";

import type {
  ServiceType,
  CargoType,
} from "@/src/features/shipment/types/shipment.type";


type Props = {
  serviceType?: ServiceType;
  weightKg?: number;
  distance?: number;
  packageCount?: number;
  cargoType?: CargoType;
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

  const formatMoney = useMemo(
    () => (v: number) => v.toLocaleString("vi-VN"),
    []
  );

  const totalFee = useMemo(() => {
    return calcShippingFee({
      service: serviceType,
      weight: weightKg,
      distance,
      packageCount,
      cargoType,
      declaredValue,
      isDeclared,
    });
  }, [
    serviceType,
    weightKg,
    distance,
    packageCount,
    cargoType,
    declaredValue,
    isDeclared,
  ]);

   const deliveryDeadlineHours = useMemo(() => {
    if (!distance) return null;
    return getDeadline(serviceType, distance);
  }, [serviceType, distance]);

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm space-y-3">

      {/* SHIPPING FEE */}
      <div className="flex justify-between">
        <span>Phí vận chuyển</span>
        <b>{formatMoney(totalFee)} VND</b>
      </div>

      {/* DEADLINE */}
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