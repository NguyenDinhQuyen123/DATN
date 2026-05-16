"use client";

import { useEffect, useMemo, useState } from "react";


type Props = {
  onChange?: (data: {
    declaredValue: number;
    isDeclared: boolean;
    partialDelivery: boolean;
  }) => void;
};


export default function DeclareGoodsSection({ onChange }: Props) {
  const [declaredValue, setDeclaredValue] = useState(0);
  const [isDeclaredChecked, setIsDeclaredChecked] = useState(false);
  const [partialDelivery, setPartialDelivery] = useState(false);

  const DECLARED_PERCENT = 0.01;

  
  const declaredFee = useMemo(() => {
    return isDeclaredChecked
      ? declaredValue * DECLARED_PERCENT
      : 0;
  }, [declaredValue, isDeclaredChecked]);


  const formatMoney = (value: number) =>
    value.toLocaleString("vi-VN");


  const parseMoney = (value: string) =>
    Number(value.replace(/[^0-9]/g, "")) || 0;


  useEffect(() => {
    onChange?.({
      declaredValue,
      isDeclared: isDeclaredChecked,
      partialDelivery,
    });
  }, [
    declaredValue,
    isDeclaredChecked,
    partialDelivery,
    onChange,
  ]);

  const handleDeclaredChange = (value: string) => {
    setDeclaredValue(parseMoney(value));
  };

  const handleToggleDeclared = (checked: boolean) => {
    setIsDeclaredChecked(checked);

    if (!checked) {
      setDeclaredValue(0);
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm space-y-4">

      <h2 className="font-semibold text-xl text-red-500">
        6. Khai giá hàng hóa
      </h2>

      {/* DECLARED CHECKBOX */}
      <label className="flex items-center gap-2 text-lg">
        <input
          type="checkbox"
          checked={isDeclaredChecked}
          onChange={(e) =>
            handleToggleDeclared(e.target.checked)
          }
        />
        Khai giá hàng hóa
      </label>

      {/* DECLARED FORM */}
      {isDeclaredChecked && (
        <div className="grid grid-cols-2 gap-4">

          {/* VALUE INPUT */}
          <div>
            <label className="text-sm font-medium mb-1">
              Giá trị hàng hóa
            </label>

            <div className="flex border rounded-lg overflow-hidden">
              <input
                type="text"
                value={
                  declaredValue
                    ? formatMoney(declaredValue)
                    : ""
                }
                onChange={(e) =>
                  handleDeclaredChange(e.target.value)
                }
                className="flex-1 px-3 py-2 outline-none"
                placeholder="0"
              />

              <div className="bg-gray-100 px-3 flex items-center text-sm">
                VND
              </div>
            </div>
          </div>

          {/* FEE DISPLAY */}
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

      {/* PARTIAL DELIVERY */}
      <div className="pt-4">
        <label className="flex items-center gap-2 text-lg">
          <input
            type="checkbox"
            checked={partialDelivery}
            onChange={(e) =>
              setPartialDelivery(e.target.checked)
            }
          />
          Giao một phần
        </label>
      </div>
    </div>
  );
}