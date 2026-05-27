"use client";

import Field, { cls } from "../Field";
import type { Dispatch, SetStateAction, RefObject } from "react";
import type { Form, FieldError } from "../AdminShipmentFormModal";

import { useRegion } from "@/src/features/region/hooks/useRegion";
import AddressAutocomplete from "@/src/features/auth/register/components/AddressAutocomplete";


type Props = {
  form: Form;
  errors: FieldError;
  firstRef: RefObject<HTMLInputElement | null>;
  setForm: Dispatch<SetStateAction<Form>>;
};

export default function ReceiverTab({
  form,
  errors,
  firstRef,
  setForm,
}: Props) {

  const {
    provinces,
    wards,
    onSelectProvince,
    onSelectWard,
    selectedProvince,
    selectedWard,
    loadingProvinces,
    loadingWards,
  } = useRegion();

  

  return (
    <>
      {/* NAME + PHONE */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Tên người nhận" error={errors.receiverName}>
          <input
            ref={firstRef}
            placeholder="Họ tên người nhận"
            className={cls(errors.receiverName)}
            value={form.receiverName}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                receiverName: e.target.value,
              }))
            }
          />
        </Field>

        <Field label="SĐT người nhận" error={errors.receiverPhone}>
          <input
            placeholder="0901234567"
            className={cls(errors.receiverPhone)}
            value={form.receiverPhone}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                receiverPhone: e.target.value,
              }))
            }
          />
        </Field>
      </div>

      {/* PROVINCE + WARD */}
      <div className="grid grid-cols-2 gap-3 mt-3">
        <Field label="Tỉnh/TP nhận">
          <select
            className={cls()}
            value={selectedProvince ?? ""}
            onChange={(e) => {
              const code = e.target.value;
              onSelectProvince(code);

              const province = provinces.find((p) => p.code === code);

              setForm((prev) => ({
                ...prev,
                receiverRegionProvince: province?.name ?? "",
                receiverRegionWard: "",
              }));
            }}
            disabled={loadingProvinces}
          >
            <option value="">-- Chọn tỉnh/thành --</option>
            {provinces.map((p) => (
              <option key={p.code} value={p.code}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Phường/Xã nhận">
          <select
            className={cls()}
            value={selectedWard ?? ""}
            onChange={(e) => {
              const code = e.target.value;
              onSelectWard(code);

              const ward = wards.find((w) => w.code === code);

              setForm((prev) => ({
                ...prev,
                receiverRegionWard: ward?.name ?? "",
              }));
            }}
            disabled={!selectedProvince || loadingWards}
          >
            <option value="">-- Chọn phường/xã --</option>
            {wards.map((w) => (
              <option key={w.code} value={w.code}>
                {w.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Địa chỉ chi tiết" error={errors.receiverAddress}>
        <AddressAutocomplete
          value={form.receiverAddress}
          provinceName={form.receiverRegionProvince ?? ""}
          wardName={form.receiverRegionWard ?? ""}
          placeholder="Số nhà, đường..."
          onChange={(value) =>
            setForm((prev) => ({
              ...prev,
              receiverAddress: value,
            }))
          }
          onSelect={({ label, lat, lng }) => {
            setForm((prev) => ({
              ...prev,
              receiverAddress: label,
              receiverLatitude: lat,
              receiverLongitude: lng,
            }));
          }}
        />
      </Field>
    </>
  );
}