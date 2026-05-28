"use client";

import Field, { cls } from "../Field";
import type { Dispatch, SetStateAction, RefObject } from "react";
import type { Form, FieldError } from "../AdminShipmentFormModal";

import { useRegion } from "@/src/features/region/hooks/useRegion";
import AddressAutocomplete from "@/src/features/auth/register/components/AddressAutocomplete";
import { useEffect } from "react";
import { useProfile } from "../../../hooks/useProfile";

type Props = {
  form: Form;
  errors: FieldError;
  firstRef: RefObject<HTMLInputElement | null>;
  setForm: Dispatch<SetStateAction<Form>>;
};

export default function SenderTab({
  form,
  errors,
  firstRef,
  setForm,
}: Props) {
  const { data: profile } = useProfile();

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

  useEffect(() => {
    if (!profile) return;

    setForm((prev) => ({
      ...prev,

      senderLatitude: profile.postOffice?.latitude || 0,
      senderLongitude: profile.postOffice?.longitude || 0,
      dropoffMethod: "POST_OFFICE_DROPOFF",
      dropoffPostOfficeId: profile.postOffice?.id || "",
    }));
  }, [profile, setForm]);

  return (
    <>
      {/* NAME + PHONE */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Tên người gửi" error={errors.senderName}>
          <input
            ref={firstRef}
            placeholder="Họ tên người gửi"
            className={cls(errors.senderName)}
            value={form.senderName}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                senderName: e.target.value,
              }))
            }
          />
        </Field>

        <Field label="SĐT người gửi" error={errors.senderPhone}>
          <input
            placeholder="0901234567"
            className={cls(errors.senderPhone)}
            value={form.senderPhone}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                senderPhone: e.target.value,
              }))
            }
          />
        </Field>
      </div>

      {/* PROVINCE + WARD */}
      <div className="grid grid-cols-2 gap-3 mt-3">
        <Field label="Tỉnh/TP gửi">
          <select
            className={cls()}
            value={selectedProvince ?? ""}
            onChange={(e) => {
              const code = e.target.value;
              onSelectProvince(code);

              const province = provinces.find((p) => p.code === code);

              setForm((prev) => ({
                ...prev,
                senderRegionProvince: province?.name ?? "",
                senderRegionWard: "",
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

        <Field label="Phường/Xã gửi">
          <select
            className={cls()}
            value={selectedWard ?? ""}
            onChange={(e) => {
              const code = e.target.value;
              onSelectWard(code);

              const ward = wards.find((w) => w.code === code);

              setForm((prev) => ({
                ...prev,
                senderRegionWard: ward?.name ?? "",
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

      <Field label="Địa chỉ chi tiết" error={errors.senderAddress}>
        <AddressAutocomplete
          value={form.senderAddress}
          provinceName={form.senderRegionProvince ?? ""}
          wardName={form.senderRegionWard ?? ""}
          placeholder="Số nhà, đường..."
          onChange={(value) =>
            setForm((prev) => ({
              ...prev,
              senderAddress: value,
            }))
          }
          onSelect={({ label }) => {
            setForm((prev) => ({
              ...prev,
              senderAddress: label,
            }));
          }}
        />
      </Field>
    </>
  );
}