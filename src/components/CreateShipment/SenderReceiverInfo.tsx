"use client";

import { useEffect, useMemo, useState } from "react";
import { useRegion } from "@/src/hooks/useRegion";
import { useAuth } from "@/src/hooks/useAuth";
import { ReceiverSenderForm } from "@/src/types/shipment";
import { Profile } from "@/src/types/auth";

type Props = {
  onChange?: (data: ReceiverSenderForm & {
    receiverProvince?: string;
    receiverWard?: string;
    storeShipmentCode?: string;
  }) => void;
};

export default function SenderReceiverInfo({ onChange }: Props) {
  const { provinces, wards, onSelectProvince, onSelectWard } = useRegion();
  const { user } = useAuth();

  const profile = user as Profile | null;

  const sender = useMemo(() => ({
    senderName: profile?.fullName || "",
    senderPhone: profile?.phone || "",
    senderAddress: profile?.address || "",
    senderRegionProvince: profile?.customerRegionProvince || "",
    senderRegionWard: profile?.customerRegionWard || "",
  }), [profile]);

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

 useEffect(() => {
  if (!onChange) return;

  onChange({
    receiverName: form.receiverName,
    receiverPhone: form.receiverPhone,
    receiverAddress: form.receiverAddress,
    receiverRegionProvince: form.receiverRegionProvince,
    receiverRegionWard: form.receiverRegionWard,

    provinceCode: form.provinceCode,
    provinceName: form.provinceName,
    wardCode: form.wardCode,
    wardName: form.wardName,

    receiverProvince: form.receiverRegionProvince,
    receiverWard: form.receiverRegionWard,

    storeShipmentCode: form.storeShipmentCode,
    ...sender,
  });
  
  // Xem du lieu nguoi gui lay tu getProfile 
  console.log("Sender data:", {
    senderName: sender.senderName,
    senderPhone: sender.senderPhone,
    senderAddress: sender.senderAddress,
    senderRegionProvince: sender.senderRegionProvince,
    senderRegionWard: sender.senderRegionWard,

  });
}, [form, sender]); 

  const handleProvinceChange = (code: string) => {
    const selected = provinces.find((p) => p.code === code);

    setForm((prev) => ({
      ...prev,
      provinceCode: code,
      provinceName: selected?.name || "",
      wardCode: "",
      wardName: "",
      receiverRegionProvince: selected?.name || "",
      receiverRegionWard: "",
    }));

    if (code) onSelectProvince(code);
  };

  const handleWardChange = (code: string) => {
    const selected = wards.find((w) => w.code === code);

    setForm((prev) => ({
      ...prev,
      wardCode: code,
      wardName: selected?.name || "",
      receiverRegionWard: selected?.name || "",
    }));

    if (code) onSelectWard(code);
  };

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
          setForm((prev) => ({ ...prev, receiverName: e.target.value }))
        }
      />

      <input
        className="input"
        placeholder="SĐT"
        value={form.receiverPhone}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, receiverPhone: e.target.value }))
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
          setForm((prev) => ({
            ...prev,
            receiverAddress: e.target.value,
          }))
        }
      />
      <input
        className="input"
        placeholder="Mã đơn hàng"
        value={form.storeShipmentCode}
        onChange={(e) =>
          setForm((prev) => ({
            ...prev,
            storeShipmentCode: e.target.value,
          }))
        }
      />
    </div>
  );
}