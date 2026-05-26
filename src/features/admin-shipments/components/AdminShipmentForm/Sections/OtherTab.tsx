import { Dispatch, SetStateAction } from "react";
import { SHIPMENT_STATUSES, STATUS_CONFIG } from "../../../constants/shipment.constant";
import { ShipmentStatus } from "../../../types/shipment.type";
import Field, { cls } from "../Field";
import { Form } from "../AdminShipmentFormModal";

type Props = {
  form: Form;
  errors: Partial<Record<keyof Form, string>>;
  editId: string | null;
  setForm: Dispatch<SetStateAction<Form>>;
};

export default function OtherTab({
  form,
  errors,
  editId,
  setForm,
}: Props) {
  return (
    <>
      <div className="grid grid-cols-2 gap-3">

        <Field label="Dịch vụ vận chuyển">
          <select
            className={cls()}
            value={form.serviceType ?? ""}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                serviceType:
                  e.target.value || undefined,
              }))
            }
          >
            <option value="">
              -- Chọn dịch vụ --
            </option>

            {[
              "FAST",
              "STANDARD",
              "ECONOMY",
            ].map((s) => (
              <option
                key={s}
                value={s}
              >
                {s}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Thời gian giao hàng (giờ)">
          <input
            type="number"
            min={0}
            placeholder="Không bắt buộc"
            className={cls()}
            value={
              form.deliveryDeadlineHours ?? ""
            }
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                deliveryDeadlineHours:
                  Number(e.target.value) ||
                  undefined,
              }))
            }
          />
        </Field>

      </div>

      <Field label="Ghi chú">
        <textarea
          rows={3}
          placeholder="Hàng dễ vỡ..."
          className={
            cls() + " resize-none"
          }
          value={form.notes ?? ""}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              notes: e.target.value,
            }))
          }
        />
      </Field>

      {editId && form.status && (
        <Field
          label="Trạng thái"
          error={errors.status}
        >
          <select
            className={cls(errors.status)}
            value={form.status}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                status:
                  e.target
                    .value as ShipmentStatus,
              }))
            }
          >
            {SHIPMENT_STATUSES.map((s) => (
              <option
                key={s}
                value={s}
              >
                {STATUS_CONFIG[s].label}
              </option>
            ))}
          </select>
        </Field>
      )}
    </>
  );
}