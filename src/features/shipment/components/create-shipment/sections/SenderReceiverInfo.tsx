"use client";

import {
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";

import { HomeIcon, MapPin } from "lucide-react";

import { useRegion } from "@/src/features/region/hooks/useRegion";
import { useProfile } from "@/src/features/profile/hooks/useProfile";

import type { ReceiverSenderForm } from "@/src/features/shipment/types/shipment.type";

import { useLocationAutocomplete } from "@/src/features/location/hooks/useLocation";

import type { LocationItem } from "@/src/features/location/types/location.type";

type ReceiverForm = {
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverRegionProvince: string;
  receiverRegionWard: string;
  receiverLatitude: number;
  receiverLongitude: number;
  storeShipmentCode: string;
  // local UI only
  provinceCode: string;
  provinceName: string;
  wardCode: string;
  wardName: string;
};

type Props = {
  onChange?: (data: ReceiverSenderForm) => void;
};

export default function SenderReceiverInfo({
  onChange,
}: Props) {
  const { data: profile } = useProfile();

  const {
    provinces,
    wards,
    onSelectProvince,
    onSelectWard,
  } = useRegion();

  const [searchText, setSearchText] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Sender data được derive trực tiếp từ profile — không lưu vào state
  // Khi profile thay đổi, sender tự cập nhật mà không cần useEffect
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

  // Chỉ lưu receiver fields vào state (phần người dùng nhập)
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

  // Merge sender + receiver thành payload hoàn chỉnh — pure derivation, không cần effect
  const mergedForm = useMemo((): ReceiverSenderForm => ({
    ...sender,
    ...form,
  }), [sender, form]);

  const searchQuery = useMemo(() => {
    return [
      searchText,
      form.receiverRegionWard,
      form.receiverRegionProvince,
    ]
      .filter(Boolean)
      .join(", ");
  }, [searchText, form.receiverRegionWard, form.receiverRegionProvince]);

  const { data: locations } = useLocationAutocomplete({
    text: searchQuery,
  });

  // Emit ra ngoài mỗi khi mergedForm thay đổi (bao gồm cả khi profile load xong)
  useEffect(() => {
    onChange?.(mergedForm);
  }, [onChange, mergedForm]);

  const handleProvinceChange = useCallback(
    (code: string) => {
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

      if (code) {
        onSelectProvince(code);
      }
    },
    [provinces, onSelectProvince]
  );

  const handleWardChange = useCallback(
    (code: string) => {
      const selected = wards.find((w) => w.code === code);

      setForm((prev) => ({
        ...prev,
        wardCode: code,
        wardName: selected?.name || "",
        receiverRegionWard: selected?.name || "",
      }));

      if (code) {
        onSelectWard(code);
      }
    },
    [wards, onSelectWard]
  );

  const handleInputChange = useCallback(
    (key: keyof ReceiverSenderForm, value: string | number) => {
      setForm((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm space-y-5 border border-gray-100">
      <h2 className="font-bold text-xl text-red-500">
        1. Thông tin người nhận
      </h2>

      {/* RECEIVER NAME */}
      <input
        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
        placeholder="Tên người nhận"
        value={form.receiverName}
        onChange={(e) => handleInputChange("receiverName", e.target.value)}
      />

      {/* RECEIVER PHONE */}
      <input
        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
        placeholder="SĐT"
        value={form.receiverPhone}
        onChange={(e) => handleInputChange("receiverPhone", e.target.value)}
      />

      {/* REGION */}
      <div className="grid grid-cols-2 gap-3">
        <select
          className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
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
          className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
          value={form.wardCode}
          onChange={(e) => handleWardChange(e.target.value)}
          disabled={!wards.length}
        >
          <option value="">Chọn quận/huyện</option>
          {wards.map((w) => (
            <option key={w.code} value={w.code}>
              {w.name}
            </option>
          ))}
        </select>
      </div>

      {/* ADDRESS */}
      <div className="relative">
        <div className="relative">
          <HomeIcon className="absolute left-3 top-3 text-gray-400" />
          <input
            className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
            placeholder="Địa chỉ chi tiết"
            value={form.receiverAddress}
            onFocus={() => setShowSuggestions(true)}
            onChange={(e) => {
              handleInputChange("receiverAddress", e.target.value);
              setSearchText(e.target.value);
              setShowSuggestions(true);
            }}
          />
        </div>

        {/* SUGGESTIONS */}
        {showSuggestions && !!locations?.data?.data?.results.length && (
          <div
            className="absolute z-50 bg-white border border-gray-200 rounded-2xl w-full mt-2 overflow-hidden shadow-2xl"
            onMouseLeave={() => setShowSuggestions(false)}
          >
            <div className="max-h-72 overflow-y-auto">
              {locations.data.data.results
                .slice(0, 5)
                .map((item: LocationItem) => (
                  <button
                    type="button"
                    key={item.placeId}
                    className="w-full text-left px-4 py-4 hover:bg-red-50 transition border-b border-gray-100 last:border-none"
                    onClick={() => {
                      const fullAddress =
                        `${item.houseNumber ?? ""} ${item.street ?? ""}`.trim();

                      setForm((prev) => ({
                        ...prev,
                        receiverAddress: fullAddress,
                        receiverLatitude: item.lat,
                        receiverLongitude: item.lon,
                      }));

                      setSearchText("");
                      setShowSuggestions(false);
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        <MapPin size={18} className="text-red-500" />
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.houseNumber} {item.street}
                        </p>

                        <p className="text-sm text-gray-500 mt-1">
                          {form.receiverRegionWard}
                          {form.receiverRegionWard && form.receiverRegionProvince
                            ? ", "
                            : ""}
                          {form.receiverRegionProvince}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* STORE SHIPMENT CODE */}
      <input
        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
        placeholder="Mã đơn hàng"
        value={form.storeShipmentCode}
        onChange={(e) =>
          handleInputChange("storeShipmentCode", e.target.value)
        }
      />
    </div>
  );
}