"use client";

import { useEffect, useMemo } from "react";
import { CreatePricingRequest } from "../../../types/pricing.type";
import { usePricingEstimate } from "../../../hooks/use-pricing";

type Props = {
  form: Partial<CreatePricingRequest>;
  onChangePricing?: (data: {
    shippingFee: number;
    deliveryDeadlineHours: number;
  }) => void;
};

export default function Pricing({ form, onChangePricing }: Props) {
  /**
   * Build request
   */
  const pricingRequest = useMemo(
    (): CreatePricingRequest | null => {
      if (
        !form.serviceType ||
        form.senderLatitude == null ||
        form.receiverLatitude == null ||
        form.weightKg == null
      ) {
        return null;
      }

      return {
        serviceType: form.serviceType,
        productType: form.productType ?? null,
        packageCount: Number(form.packageCount || 1),
        weightKg: Number(form.weightKg || 0),
        lengthCm: Number(form.lengthCm || 0),
        widthCm: Number(form.widthCm || 0),
        heightCm: Number(form.heightCm || 0),
        declaredValue: Number(form.declaredValue || 0),

        senderLatitude: form.senderLatitude,
        senderLongitude: form.senderLongitude || 0,
        receiverLatitude: form.receiverLatitude,
        receiverLongitude: form.receiverLongitude || 0,

        senderRegionProvince: form.senderRegionProvince || "",
        senderRegionWard: form.senderRegionWard || "",
        receiverRegionProvince: form.receiverRegionProvince || "",
        receiverRegionWard: form.receiverRegionWard || "",

        codAmount: Number(form.codAmount || 0),
        isPaymentReceiver: !!form.isPaymentReceiver,
      };
    },
    [form]
  );

  const { data, isLoading, error } = usePricingEstimate(pricingRequest);

  const pricing = data?.data ?? null;

  /**
   * Parse estimated delivery time → hours
   */
const parseDeliveryHours = (
  value: string | number | null | undefined
): number => {
  if (!value) return 0;

  let hours = 0;

  if (typeof value === "number") {
    hours = Number.isFinite(value) ? value : 0;
  } else {
    const date = new Date(value);
    if (isNaN(date.getTime())) return 0;

    const now = new Date();
    const diffMs = date.getTime() - now.getTime();
    hours = diffMs / (1000 * 60 * 60);
  }

  if (hours < 0) return 0;


  return Math.floor(hours);
};

  /**
   * Format display hours
   */
  const formatHours = (
    value: string | number | null | undefined
  ): string => {
    const hours = parseDeliveryHours(value);

    if (hours <= 0) return "0h";
    if (hours > 1000) return "0h";

    return `${Math.floor(hours)}h`;
  };

  /**
   * SEND DATA TO PARENT
   */
  useEffect(() => {
    if (!pricing || !onChangePricing) return;

    onChangePricing({
      shippingFee: pricing.totalShippingFee ?? 0,
      deliveryDeadlineHours: parseDeliveryHours(pricing.estimatedDeliveryTime),
    });
  }, [pricing, onChangePricing]);

  return (
    <div className="rounded-2xl bg-white p-6 space-y-5 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800">
        Giá vận chuyển
      </h2>

      {!pricingRequest && (
        <p className="text-sm text-gray-500">Chưa xác định</p>
      )}

      {isLoading && (
        <div className="text-sm text-blue-500">Đang tính giá...</div>
      )}

      {error && (
        <div className="text-sm text-red-500">
          Không thể tính giá, vui lòng thử lại
        </div>
      )}

      {pricing && (
        <div className="space-y-4 text-sm">
          {/* Shipping fee */}
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Phí vận chuyển</span>
            <span className="font-medium">
              {(pricing.totalShippingFee ?? 0).toLocaleString("vi-VN")} đ
            </span>
          </div>

          {/* Service fee */}
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Phí dịch vụ</span>
            <span className="font-medium">
              {(pricing.serviceFee?.amount ?? 0).toLocaleString("vi-VN")} đ
            </span>
          </div>

          {/* Delivery time */}
          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-gray-600">
              Thời gian giao dự kiến
            </span>

            <span className="font-medium text-blue-600">
              {formatHours(pricing.estimatedDeliveryTime)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}