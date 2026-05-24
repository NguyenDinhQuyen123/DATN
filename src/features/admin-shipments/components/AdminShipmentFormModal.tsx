"use client";

import { useEffect, useRef, useState } from "react";
import { Package, Plus, Edit2 } from "lucide-react";
import { useShipment } from "../hooks/useShipment";
import { CreateShipmentDto, ShipmentPriority, ShipmentStatus, ShipmentType, UpdateShipmentDto } from "../types/shipment.type";
import { SHIPMENT_PRIORITIES, SHIPMENT_STATUSES, SHIPMENT_TYPES, STATUS_CONFIG, PRIORITY_CONFIG, TYPE_CONFIG } from "../constants/shipment.constant";
import FormModal from "@/src/shared/components/ui/form-modal";

type Props = { open: boolean; onClose: () => void; editId: string | null };
type Form = CreateShipmentDto & { status?: ShipmentStatus };
type FieldError = Partial<Record<keyof Form, string>>;

const INITIAL: Form = {
  customer: "", sender: "", senderPhone: "", senderAddr: "",
  receiver: "", receiverPhone: "", receiverAddr: "",
  region: "Nội thành", type: "PARCEL", priority: "STANDARD",
  weight: 0, fee: 0, notes: "",
};

function validate(form: Form): FieldError {
  const e: FieldError = {};
  if (!form.customer.trim())     e.customer     = "Tên khách hàng không được để trống";
  if (!form.sender.trim())       e.sender       = "Người gửi không được để trống";
  if (!form.senderPhone.trim())  e.senderPhone  = "SĐT người gửi không được để trống";
  if (!form.senderAddr.trim())   e.senderAddr   = "Địa chỉ gửi không được để trống";
  if (!form.receiver.trim())     e.receiver     = "Người nhận không được để trống";
  if (!form.receiverPhone.trim())e.receiverPhone= "SĐT người nhận không được để trống";
  if (!form.receiverAddr.trim()) e.receiverAddr = "Địa chỉ nhận không được để trống";
  if (form.weight <= 0)          e.weight       = "Trọng lượng phải > 0";
  if (form.fee < 0)              e.fee          = "Phí không hợp lệ";
  return e;
}

const cls = (err?: string) =>
  `w-full rounded-xl border px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:ring-2 placeholder:text-slate-400 ${
    err
      ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-100"
      : "border-slate-200 bg-slate-50 focus:border-blue-400 focus:ring-blue-100 hover:border-slate-300"
  }`;

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 pt-1">
      <div className="h-px flex-1 bg-slate-100" />
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{children}</span>
      <div className="h-px flex-1 bg-slate-100" />
    </div>
  );
}

export default function AdminShipmentFormModal({ open, onClose, editId }: Props) {
  const { useCreate, useUpdate, useGetById } = useShipment();
  const { mutate: create, isPending: isCreating } = useCreate();
  const { mutate: update, isPending: isUpdating } = useUpdate();
  const { data } = useGetById(editId ?? undefined);

  const [form, setForm]       = useState<Form>(INITIAL);
  const [errors, setErrors]   = useState<FieldError>({});
  const [submitted, setSubmitted] = useState(false);
  const firstRef = useRef<HTMLInputElement>(null);
  const isLoading = isCreating || isUpdating;

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => { setForm(INITIAL); setErrors({}); setSubmitted(false); }, 200);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => firstRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (data?.data) {
      const s = data.data;
      setForm({
        customer: s.customer, sender: s.sender, senderPhone: s.senderPhone,
        senderAddr: s.senderAddr, receiver: s.receiver, receiverPhone: s.receiverPhone,
        receiverAddr: s.receiverAddr, region: s.region, type: s.type,
        priority: s.priority, weight: s.weight, fee: s.fee,
        codAmount: s.codAmount, notes: s.notes, status: s.status,
        shipperId: s.shipper?.id,
      });
    }
  }, [data]);

  useEffect(() => {
    if (submitted) setErrors(validate(form));
  }, [form, submitted]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = () => {
    setSubmitted(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (editId) {
      update({ id: editId, dto: form as UpdateShipmentDto }, { onSuccess: onClose });
    } else {
      create(form, { onSuccess: onClose });
    }
  };

  const footer = (
    <>
      <button onClick={onClose} disabled={isLoading} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50">Huỷ</button>
      <button onClick={handleSubmit} disabled={isLoading} className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 active:scale-95 disabled:opacity-60">
        {isLoading ? "Đang lưu..." : editId ? <><Edit2 className="h-4 w-4" />Cập nhật</> : <><Plus className="h-4 w-4" />Tạo vận đơn</>}
      </button>
    </>
  );

  return (
    <FormModal
      open={open} onClose={onClose}
      title={editId ? "Cập nhật vận đơn" : "Tạo vận đơn mới"}
      icon={editId ? <Edit2 className="h-4 w-4" /> : <Package className="h-4 w-4" />}
      footer={footer}
    >
      {/* Khách hàng */}
      <Field label="Khách hàng" error={errors.customer}>
        <input ref={firstRef} placeholder="Tên khách hàng" className={cls(errors.customer)} value={form.customer} onChange={(e) => set("customer", e.target.value)} />
      </Field>

      <SectionTitle>Thông tin người gửi</SectionTitle>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Người gửi" error={errors.sender}>
          <input placeholder="Tên người gửi" className={cls(errors.sender)} value={form.sender} onChange={(e) => set("sender", e.target.value)} />
        </Field>
        <Field label="SĐT người gửi" error={errors.senderPhone}>
          <input placeholder="0901234567" className={cls(errors.senderPhone)} value={form.senderPhone} onChange={(e) => set("senderPhone", e.target.value)} />
        </Field>
      </div>
      <Field label="Địa chỉ gửi" error={errors.senderAddr}>
        <input placeholder="Số nhà, đường, quận, tỉnh/TP" className={cls(errors.senderAddr)} value={form.senderAddr} onChange={(e) => set("senderAddr", e.target.value)} />
      </Field>

      <SectionTitle>Thông tin người nhận</SectionTitle>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Người nhận" error={errors.receiver}>
          <input placeholder="Tên người nhận" className={cls(errors.receiver)} value={form.receiver} onChange={(e) => set("receiver", e.target.value)} />
        </Field>
        <Field label="SĐT người nhận" error={errors.receiverPhone}>
          <input placeholder="0901234567" className={cls(errors.receiverPhone)} value={form.receiverPhone} onChange={(e) => set("receiverPhone", e.target.value)} />
        </Field>
      </div>
      <Field label="Địa chỉ nhận" error={errors.receiverAddr}>
        <input placeholder="Số nhà, đường, quận, tỉnh/TP" className={cls(errors.receiverAddr)} value={form.receiverAddr} onChange={(e) => set("receiverAddr", e.target.value)} />
      </Field>

      <SectionTitle>Thông tin hàng hoá</SectionTitle>
      <div className="grid grid-cols-3 gap-3">
        <Field label="Loại hàng" error={errors.type}>
          <select className={cls(errors.type)} value={form.type} onChange={(e) => set("type", e.target.value as ShipmentType)}>
           {SHIPMENT_TYPES.map((t: ShipmentType) => (
  <option key={t} value={t}>{TYPE_CONFIG[t].icon} {TYPE_CONFIG[t].label}</option>
))}
          </select>
        </Field>
        <Field label="Ưu tiên" error={errors.priority}>
          <select className={cls(errors.priority)} value={form.priority} onChange={(e) => set("priority", e.target.value as ShipmentPriority)}>
           {SHIPMENT_PRIORITIES.map((p: ShipmentPriority) => (
  <option key={p} value={p}>{PRIORITY_CONFIG[p].label}</option>
))}
          </select>
        </Field>
        <Field label="Khu vực" error={errors.region}>
          <select className={cls(errors.region)} value={form.region} onChange={(e) => set("region", e.target.value)}>
            <option value="Nội thành">Nội thành</option>
            <option value="Ngoại thành">Ngoại thành</option>
            <option value="Liên tỉnh">Liên tỉnh</option>
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Field label="Trọng lượng (kg)" error={errors.weight}>
          <input type="number" min={0} step={0.1} placeholder="0.0" className={cls(errors.weight)} value={form.weight} onChange={(e) => set("weight", Number(e.target.value))} />
        </Field>
        <Field label="Phí vận chuyển (₫)" error={errors.fee}>
          <input type="number" min={0} placeholder="0" className={cls(errors.fee)} value={form.fee} onChange={(e) => set("fee", Number(e.target.value))} />
        </Field>
        <Field label="Tiền COD (₫)">
          <input type="number" min={0} placeholder="0" className={cls()} value={form.codAmount ?? ""} onChange={(e) => set("codAmount", Number(e.target.value) || undefined)} />
        </Field>
      </div>

      {/* Status chỉ hiện khi edit */}
      {editId && (
        <Field label="Trạng thái" error={errors.status}>
          <select className={cls(errors.status)} value={form.status ?? "PENDING"} onChange={(e) => set("status", e.target.value as ShipmentStatus)}>
            {SHIPMENT_STATUSES.map((s: ShipmentStatus) => (
  <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
))}
          </select>
        </Field>
      )}

      <Field label="Ghi chú">
        <textarea
          placeholder="Hàng dễ vỡ, yêu cầu đặc biệt..."
          rows={2}
          className={cls() + " resize-none"}
          value={form.notes ?? ""}
          onChange={(e) => set("notes", e.target.value)}
        />
      </Field>
    </FormModal>
  );
}