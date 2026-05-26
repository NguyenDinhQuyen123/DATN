"use client";

import Field, { cls } from "../Field";

import type { Dispatch, SetStateAction, RefObject } from "react";
import type { Form, FieldError } from "../AdminShipmentFormModal";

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
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Tên người gửi" error={errors.senderName}>
          <input
            ref={firstRef}
            placeholder="Họ tên người gửi"
            className={cls(errors.senderName)}
            value={form.senderName}
            onChange={(e) => setForm((prev) => ({ ...prev, senderName: e.target.value }))}
          />
        </Field>

        <Field label="SĐT người gửi" error={errors.senderPhone}>
          <input
            placeholder="0901234567"
            className={cls(errors.senderPhone)}
            value={form.senderPhone}
            onChange={(e) => setForm((prev) => ({ ...prev, senderPhone: e.target.value }))}
          />
        </Field>
      </div>

      <Field label="Địa chỉ gửi" error={errors.senderAddress}>
        <input
          placeholder="Số nhà, đường, quận, tỉnh/TP"
          className={cls(errors.senderAddress)}
          value={form.senderAddress}
          onChange={(e) => setForm((prev) => ({ ...prev, senderAddress: e.target.value }))}
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Tỉnh/TP gửi">
          <input
            placeholder="Tỉnh / Thành phố"
            className={cls()}
            value={form.senderRegionProvince ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, senderRegionProvince: e.target.value || undefined }))
            }
          />
        </Field>

        <Field label="Phường/Xã gửi">
          <input
            placeholder="Phường / Xã"
            className={cls()}
            value={form.senderRegionWard ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, senderRegionWard: e.target.value || undefined }))
            }
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Vĩ độ gửi">
          <input
            type="number"
            placeholder="10.762..."
            className={cls()}
            value={form.senderLatitude ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, senderLatitude: Number(e.target.value) || undefined }))
            }
          />
        </Field>

        <Field label="Kinh độ gửi">
          <input
            type="number"
            placeholder="106.660..."
            className={cls()}
            value={form.senderLongitude ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, senderLongitude: Number(e.target.value) || undefined }))
            }
          />
        </Field>
      </div>
    </>
  );
}