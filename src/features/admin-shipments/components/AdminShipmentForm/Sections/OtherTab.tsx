"use client";

import { Dispatch, SetStateAction, useState } from "react";

import {
  PRIORITY_CONFIG,
  SHIPMENT_STATUSES,
  STATUS_CONFIG,
} from "../../../constants/shipment.constant";

import {
  ShipmentPriority,
  ShipmentStatus,
} from "../../../types/shipment.type";



import Field, { cls } from "../Field";
import { Form } from "../AdminShipmentFormModal";

type Props = {
  form: Form;
  errors: Partial<Record<keyof Form, string>>;
  editId: string | null;
  setForm: Dispatch<SetStateAction<Form>>;
};

export default function OtherTab({
  form,
  errors,
  editId,
  setForm,
}: Props) {
  const [showNotes, setShowNotes] = useState(false);

  return (
    <div className="space-y-5">
      {/* ===================== SERVICE TYPE ===================== */}
      <Field label="Dịch vụ vận chuyển">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
          {(Object.keys(PRIORITY_CONFIG) as ShipmentPriority[]).map(
            (key) => {
              const config = PRIORITY_CONFIG[key];

              const isSelected = form.serviceType === key;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      serviceType: key,
                    }))
                  }
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all
                    ${
                      isSelected
                        ? `${config.bg} ${config.text} border-transparent ring-2 ring-offset-1`
                        : "bg-white text-gray-600 hover:bg-gray-50"
                    }
                  `}
                >
                  {config.label}
                </button>
              );
            }
          )}
        </div>
      </Field>

      {/* ===================== PAYMENT ===================== */}
      <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4">
        <h3 className="text-sm font-semibold text-gray-800">
          Thanh toán & khai giá
        </h3>

        <div className="flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="paymentType"
              checked={form.isPaymentSender === true}
              onChange={() =>
                setForm((prev) => ({
                  ...prev,
                  isPaymentSender: true,
                  isPaymentReceiver: false,
                }))
              }
            />
            Người gửi thanh toán
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="paymentType"
              checked={form.isPaymentReceiver === true}
              onChange={() =>
                setForm((prev) => ({
                  ...prev,
                  isPaymentSender: false,
                  isPaymentReceiver: true,
                }))
              }
            />
            Người nhận thanh toán
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Field label="Giá trị khai báo">
            <input
              type="number"
              min={0}
              placeholder="1000000"
              className={cls()}
              value={form.declaredValue ?? ""}
              onChange={(e) =>
                setForm((prev) => {
                  const declaredValue = e.target.value
                    ? Number(e.target.value)
                    : undefined;

                  return {
                    ...prev,
                    declaredValue,
                    declaredValuePercentage: 1,
                    declaredValueFee: declaredValue
                      ? declaredValue * 0.01
                      : 0,
                  };
                })
              }
            />
          </Field>

          <Field label="Phí bảo hiểm">
            <div className="flex h-[42px] items-center rounded-xl border border-gray-300 bg-gray-50 px-3 text-sm font-medium text-gray-700">
              {(form.declaredValueFee ?? 0).toLocaleString("vi-VN")} đ
            </div>
          </Field>
        </div>
      </div>

      {/* ===================== NOTES ===================== */}
      <Field label="Ghi chú">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showNotes}
              onChange={(e) => setShowNotes(e.target.checked)}
            />
            Thêm ghi chú
          </label>

          {showNotes && (
            <textarea
              rows={3}
              placeholder="Hàng dễ vỡ..."
              className={cls() + " resize-none"}
              value={form.notes ?? ""}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  notes: e.target.value,
                }))
              }
            />
          )}
        </div>
      </Field>

      {/* ===================== STATUS (EDIT ONLY) ===================== */}
      {editId && form.status && (
        <Field label="Trạng thái" error={errors.status}>
          <select
            className={cls(errors.status)}
            value={form.status}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                status: e.target.value as ShipmentStatus,
              }))
            }
          >
            {SHIPMENT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_CONFIG[s].label}
              </option>
            ))}
          </select>
        </Field>
      )}
    </div>
  );
}