import { useState } from "react";
import type { PaymentData, PaymentType } from "@/src/types/shipment";

type PaymentMethodProps = {
  onChange?: (data: PaymentData) => void;
};

export default function PaymentMethod({ onChange }: PaymentMethodProps) {
  const [paymentType, setPaymentType] = useState<PaymentType>("receiver");

  const handleChange = (type: PaymentType) => {
    setPaymentType(type);

    const data: PaymentData = {
      isPaymentSender: type === "sender",
      isPaymentReceiver: type === "receiver",
    };

    onChange?.(data);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm space-y-2">
      <h2 className="font-semibold text-xl text-red-500">
        5. Phương thức thanh toán
      </h2>

      <label className="flex gap-2">
        <input
          type="radio"
          name="pay"
          checked={paymentType === "sender"}
          onChange={() => handleChange("sender")}
        />
        Người gửi thanh toán
      </label>

      <label className="flex gap-2">
        <input
          type="radio"
          name="pay"
          checked={paymentType === "receiver"}
          onChange={() => handleChange("receiver")}
        />
        Người nhận thanh toán
      </label>
    </div>
  );
}