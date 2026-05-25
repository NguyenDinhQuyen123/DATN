"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { useRegion } from "@/src/features/region/hooks/useRegion";
import { useProfile } from "@/src/features/profile/hooks/useProfile";

import type { ReceiverSenderForm } from "@/src/features/shipment/types/shipment.type";

type Props = {
  onChange?: (
    data: ReceiverSenderForm & {
      receiverProvince?: string;
      receiverWard?: string;
      storeShipmentCode?: string;
    }
  ) => void;
};

export default function SenderReceiverInfo({ onChange }: Props) {
  const { provinces, wards, onSelectProvince, onSelectWard } = useRegion();
  const { data: profile } = useProfile();

 
  const sender = useMemo(() => {
    return {
      senderName: profile?.fullName ?? "",
      senderPhone: profile?.phone ?? "",
      senderAddress: profile?.address ?? "",
      senderRegionProvince: profile?.customerRegionProvince ?? "",
      senderRegionWard: profile?.customerRegionWard ?? "",
    };
  }, [
    profile?.fullName,
    profile?.phone,
    profile?.address,
    profile?.customerRegionProvince,
    profile?.customerRegionWard,
  ]);
  console.log("sender:", sender);

  
  const [form, setForm] = useState({
    receiverName: "",
    receiverPhone: "",
    receiverAddress: "",

    receiverRegionProvince: "",
    receiverRegionWard: "",

    provinceCode: "",
    provinceName: "",
    wardCode: "",
    wardName: "",

    storeShipmentCode: "",
  });


  const emitChange = useCallback(() => {
    if (!onChange) return;

    onChange({
      ...sender,
      ...form,
      receiverProvince: form.receiverRegionProvince,
      receiverWard: form.receiverRegionWard,
    });
  }, [onChange, sender, form]);

  useEffect(() => {
    emitChange();
  }, [form, emitChange]);


  const handleProvinceChange = useCallback(
    (code: string) => {
      const selected = provinces.find((p) => p.code === code);

      setForm((prev) => {
        const updated = {
          ...prev,
          provinceCode: code,
          provinceName: selected?.name || "",
          wardCode: "",
          wardName: "",
          receiverRegionProvince: selected?.name || "",
          receiverRegionWard: "",
        };

        if (code) onSelectProvince(code);

        return updated;
      });
    },
    [provinces, onSelectProvince]
  );

  const handleWardChange = useCallback(
    (code: string) => {
      const selected = wards.find((w) => w.code === code);

      setForm((prev) => {
        const updated = {
          ...prev,
          wardCode: code,
          wardName: selected?.name || "",
          receiverRegionWard: selected?.name || "",
        };

        if (code) onSelectWard(code);

        return updated;
      });
    },
    [wards, onSelectWard]
  );

  const handleInputChange = useCallback((key: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);


  useEffect(() => {
    console.log("profile:", profile);
    console.log("sender:", sender);
  }, [profile, sender]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm space-y-5">
      <h2 className="font-bold text-xl text-red-500">
        1. Thông tin người nhận
      </h2>

      <input
        className="input"
        placeholder="Tên người nhận"
        value={form.receiverName}
        onChange={(e) =>
          handleInputChange("receiverName", e.target.value)
        }
      />

      <input
        className="input"
        placeholder="SĐT"
        value={form.receiverPhone}
        onChange={(e) =>
          handleInputChange("receiverPhone", e.target.value)
        }
      />

      <div className="grid grid-cols-2 gap-3">
        <select
          className="input"
          value={form.provinceCode}
          onChange={(e) => handleProvinceChange(e.target.value)}
        >
          <option value="">Chọn tỉnh</option>
          {provinces.map((p) => (
            <option key={p.code} value={p.code}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={form.wardCode}
          onChange={(e) => handleWardChange(e.target.value)}
          disabled={!wards.length}
        >
          <option value="">Chọn quận</option>
          {wards.map((w) => (
            <option key={w.code} value={w.code}>
              {w.name}
            </option>
          ))}
        </select>
      </div>

      <input
        className="input"
        placeholder="Địa chỉ chi tiết"
        value={form.receiverAddress}
        onChange={(e) =>
          handleInputChange("receiverAddress", e.target.value)
        }
      />

      <input
        className="input"
        placeholder="Mã đơn hàng"
        value={form.storeShipmentCode}
        onChange={(e) =>
          handleInputChange("storeShipmentCode", e.target.value)
        }
      />
    </div>
  );
}