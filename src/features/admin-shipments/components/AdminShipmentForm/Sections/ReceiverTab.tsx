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
export default function ReceiverTab({
  form,
  errors,
  firstRef,
  setForm,
}: Props) {
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Tên người nhận" error={errors.receiverName}>
          <input
            ref={firstRef}
            placeholder="Họ tên người nhận"
            className={cls(errors.receiverName)}
            value={form.receiverName}
            onChange={(e) => setForm((prev) => ({ ...prev, receiverName: e.target.value }))}
          />
        </Field>

        <Field label="SĐT người nhận" error={errors.receiverPhone}>
          <input
            placeholder="0901234567"
            className={cls(errors.receiverPhone)}
            value={form.receiverPhone}
            onChange={(e) => setForm((prev) => ({ ...prev, receiverPhone: e.target.value }))}
          />
        </Field>
      </div>

      <Field label="Địa chỉ nhận" error={errors.receiverAddress}>
        <input
          placeholder="Số nhà, đường, quận, tỉnh/TP"
          className={cls(errors.receiverAddress)}
          value={form.receiverAddress}
          onChange={(e) => setForm((prev) => ({ ...prev, receiverAddress: e.target.value }))}
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Tỉnh/TP nhận">
          <input
            placeholder="Tỉnh / Thành phố"
            className={cls()}
            value={form.receiverRegionProvince ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, receiverRegionProvince: e.target.value || undefined }))
            }
          />
        </Field>

        <Field label="Phường/Xã nhận">
          <input
            placeholder="Phường / Xã"
            className={cls()}
            value={form.receiverRegionWard ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, receiverRegionWard: e.target.value || undefined }))
            }
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Vĩ độ nhận">
          <input
            type="number"
            placeholder="10.762..."
            className={cls()}
            value={form.receiverLatitude ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, receiverLatitude: Number(e.target.value) || undefined }))
            }
          />
        </Field>

        <Field label="Kinh độ nhận">
          <input
            type="number"
            placeholder="106.660..."
            className={cls()}
            value={form.receiverLongitude ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, receiverLongitude: Number(e.target.value) || undefined }))
            }
          />
        </Field>
      </div>
    </>
  );
}