"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { useRegion } from "@/src/features/region/hooks/useRegion";
import { useProfile } from "@/src/features/profile/hooks/useProfile";
import type { ReceiverSenderForm } from "@/src/features/shipment/types/shipment.type";
import AddressAutocomplete from "@/src/features/auth/register/components/AddressAutocomplete";

type ReceiverForm = {
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverRegionProvince: string;
  receiverRegionWard: string;
  receiverLatitude: number;
  receiverLongitude: number;
  storeShipmentCode: string;
  provinceCode: string;
  provinceName: string;
  wardCode: string;
  wardName: string;
};

type Props = {
  onChange?: (data: ReceiverSenderForm) => void;
};

export default function SenderReceiverInfo({ onChange }: Props) {
  const { data: profile } = useProfile();
  const { provinces, wards, onSelectProvince, onSelectWard } = useRegion();

  // Sender derive trực tiếp từ profile, không cần state
  const sender = useMemo(() => ({
    senderName: profile?.fullName ?? "",
    senderPhone: profile?.phone ?? "",
    senderAddress: profile?.address ?? "",
    senderRegionProvince: profile?.customerRegionProvince ?? "",
    senderRegionWard: profile?.customerRegionWard ?? "",
    senderLatitude: 0,
    senderLongitude: 0,
  }), [
    profile?.fullName,
    profile?.phone,
    profile?.address,
    profile?.customerRegionProvince,
    profile?.customerRegionWard,
  ]);

  const [form, setForm] = useState<ReceiverForm>({
    receiverName: "",
    receiverPhone: "",
    receiverAddress: "",
    receiverRegionProvince: "",
    receiverRegionWard: "",
    receiverLatitude: 0,
    receiverLongitude: 0,
    storeShipmentCode: "",
    provinceCode: "",
    provinceName: "",
    wardCode: "",
    wardName: "",
  });

  const mergedForm = useMemo((): ReceiverSenderForm => ({
    ...sender,
    ...form,
  }), [sender, form]);

  useEffect(() => {
    onChange?.(mergedForm);
  }, [onChange, mergedForm]);

  const handleProvinceChange = useCallback((code: string) => {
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
  }, [provinces, onSelectProvince]);

  const handleWardChange = useCallback((code: string) => {
    const selected = wards.find((w) => w.code === code);
    setForm((prev) => ({
      ...prev,
      wardCode: code,
      wardName: selected?.name || "",
      receiverRegionWard: selected?.name || "",
    }));
    if (code) onSelectWard(code);
  }, [wards, onSelectWard]);

  const handleInputChange = useCallback(
    (key: keyof ReceiverSenderForm, value: string | number) => {
      setForm((prev) => ({ ...prev, [key]: value }));
    }, []
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm space-y-5 border border-gray-100">
      <h2 className="font-bold text-xl text-red-500">1. Thông tin người nhận</h2>

      <input
        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
        placeholder="Tên người nhận"
        value={form.receiverName}
        onChange={(e) => handleInputChange("receiverName", e.target.value)}
      />

      <input
        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
        placeholder="SĐT"
        value={form.receiverPhone}
        onChange={(e) => handleInputChange("receiverPhone", e.target.value)}
      />
   

      <div className="grid grid-cols-2 gap-3">
        <select
          className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
          value={form.provinceCode}
          onChange={(e) => handleProvinceChange(e.target.value)}
        >
          <option value="">Chọn tỉnh</option>
          {provinces.map((p) => (
            <option key={p.code} value={p.code}>{p.name}</option>
          ))}
        </select>

        <select
          className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
          value={form.wardCode}
          onChange={(e) => handleWardChange(e.target.value)}
          disabled={!wards.length}
        >
          <option value="">Chọn quận/huyện</option>
          {wards.map((w) => (
            <option key={w.code} value={w.code}>{w.name}</option>
          ))}
        </select>
      </div>

      <AddressAutocomplete
        value={form.receiverAddress}
        provinceName={form.receiverRegionProvince}
        wardName={form.receiverRegionWard}
        placeholder="Địa chỉ chi tiết"
        onChange={(value) => handleInputChange("receiverAddress", value)}
        onSelect={({ label, lat, lng }) => {
          setForm((prev) => ({
            ...prev,
            receiverAddress: label,
            receiverLatitude: lat,
            receiverLongitude: lng,
          }));
        }}
      />

      <input
        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
        placeholder="Mã đơn hàng"
        value={form.storeShipmentCode}
        onChange={(e) => handleInputChange("storeShipmentCode", e.target.value)}
      />
    </div>
  );
}