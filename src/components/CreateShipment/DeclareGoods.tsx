"use client";

import { useEffect, useState } from "react";
type Props = {
  onChange?: (data: {
    declaredValue: number;
    isDeclared: boolean;
    partialDelivery: boolean;
  }) => void;
};
export default function DeclareGoods({ onChange }: Props) {
  const [declaredValue, setDeclaredValue] = useState<number>(0);
  const [isDeclaredChecked, setIsDeclaredChecked] = useState(false);

  const DECLARED_PERCENT = 0.01;
const declaredFee = isDeclaredChecked
  ? declaredValue * DECLARED_PERCENT
  : 0;
  const [partialDelivery, setPartialDelivery] = useState(false);

  const formatMoney = (value: number) => {
    return value.toLocaleString("vi-VN");
  };

  const parseMoney = (value: string) => {
    return Number(value.replace(/[^0-9]/g, "")) || 0;
  };
    useEffect(() => {
      onChange?.({
        declaredValue,
        isDeclared: isDeclaredChecked,
        partialDelivery,
      });
    }, [declaredValue, isDeclaredChecked, partialDelivery, onChange]);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm space-y-4">
      <h2 className="font-semibold text-xl text-red-500">
        6. Khai giá hàng hóa
      </h2>

      {/* Checkbox bật Khai giá */}
      <label className="flex items-center gap-2 text-lg">
        <input
          type="checkbox"
          checked={isDeclaredChecked}
onChange={(e) => {
  const checked = e.target.checked;
  setIsDeclaredChecked(checked);

  if (!checked) {
    setDeclaredValue(0); // reset luôn
  }
}}        />
        Khai giá hàng hóa
      </label>

      {/* Form khai giá */}
      {isDeclaredChecked && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1">
              Giá trị hàng hóa
            </label>

            <div className="flex border rounded-lg overflow-hidden">
              <input
                type="text"
                value={formatMoney(declaredValue)}
                onChange={(e) =>
                  setDeclaredValue(parseMoney(e.target.value))
                }
                className="flex-1 px-3 py-2 outline-none"
                placeholder="0"
              />
              <div className="bg-gray-100 px-3 flex items-center text-sm">
                VND
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1">
              Phí khai giá
            </label>

            <div className="flex border rounded-lg overflow-hidden bg-gray-50">
              <input
                type="text"
                value={formatMoney(declaredFee)}
                readOnly
                className="flex-1 px-3 py-2 outline-none bg-gray-50"
              />
              <div className="bg-gray-100 px-3 flex items-center text-sm">
                VND
              </div>
            </div>
          </div>
        </div>
      )}
       <div className=" pt-4">

        <label className="flex items-center gap-2 text-lg">
          <input
            type="checkbox"
            checked={partialDelivery}
            onChange={(e) => setPartialDelivery(e.target.checked)}
          />
          Giao một phần 
        </label>
      </div>
    </div>
  );
}