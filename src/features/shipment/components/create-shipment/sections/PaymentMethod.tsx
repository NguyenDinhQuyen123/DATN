"use client";

import { useState, useCallback } from "react";
import type {
  PaymentType,
  PaymentData,
} from "@/src/features/shipment/types/shipment.type";

type PaymentMethodProps = {
  onChange?: (data: PaymentData) => void;
};

export default function PaymentMethod({ onChange }: PaymentMethodProps) {
  const [paymentType, setPaymentType] =
    useState<PaymentType>("RECEIVER");

  const handleChange = useCallback(
    (type: PaymentType) => {
      setPaymentType(type);

      onChange?.({
        isPaymentSender: type === "SENDER",
        isPaymentReceiver: type === "RECEIVER",
      });
    },
    [onChange]
  );

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm space-y-2">
      <h2 className="font-semibold text-xl text-red-500">
        5. Phương thức thanh toán
      </h2>

      <label className="flex gap-2">
        <input
          type="radio"
          name="pay"
          checked={paymentType === "SENDER"}
          onChange={() => handleChange("SENDER")}
        />
        Người gửi thanh toán
      </label>

      <label className="flex gap-2">
        <input
          type="radio"
          name="pay"
          checked={paymentType === "RECEIVER"}
          onChange={() => handleChange("RECEIVER")}
        />
        Người nhận thanh toán
      </label>
    </div>
  );
}