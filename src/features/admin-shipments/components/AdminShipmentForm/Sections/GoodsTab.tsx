"use client";

import { Dispatch, RefObject, SetStateAction } from "react";
import {
  CreateShipmentDto,
  ShipmentStatus,
} from "../../../types/shipment.type";
import { FieldError } from "../AdminShipmentFormModal";
import Field, { cls } from "../Field";

type Form = CreateShipmentDto & {
  status?: ShipmentStatus;
};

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
  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Tên người nhận" error={errors.receiverName}>
          <input
            ref={firstRef}
            placeholder="Họ tên người nhận"
            className={cls(errors.receiverName)}
            value={form.receiverName}
            onChange={(e) => set("receiverName", e.target.value)}
          />
        </Field>

        <Field label="SĐT người nhận" error={errors.receiverPhone}>
          <input
            placeholder="0901234567"
            className={cls(errors.receiverPhone)}
            value={form.receiverPhone}
            onChange={(e) => set("receiverPhone", e.target.value)}
          />
        </Field>
      </div>

      <Field label="Địa chỉ nhận" error={errors.receiverAddress}>
        <input
          placeholder="Số nhà, đường, quận, tỉnh/TP"
          className={cls(errors.receiverAddress)}
          value={form.receiverAddress}
          onChange={(e) => set("receiverAddress", e.target.value)}
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Tỉnh/TP nhận">
          <input
            placeholder="Tỉnh / Thành phố"
            className={cls()}
            value={form.receiverRegionProvince ?? ""}
            onChange={(e) =>
              set("receiverRegionProvince", e.target.value || undefined)
            }
          />
        </Field>

        <Field label="Phường/Xã nhận">
          <input
            placeholder="Phường / Xã"
            className={cls()}
            value={form.receiverRegionWard ?? ""}
            onChange={(e) =>
              set("receiverRegionWard", e.target.value || undefined)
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
              set(
                "receiverLatitude",
                e.target.value
                  ? Number(e.target.value)
                  : undefined
              )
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
              set(
                "receiverLongitude",
                e.target.value
                  ? Number(e.target.value)
                  : undefined
              )
            }
          />
        </Field>
      </div>
    </>
  );
}