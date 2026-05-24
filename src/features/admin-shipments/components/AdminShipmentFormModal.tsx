"use client";

import { useEffect, useRef, useState } from "react";
import { Package, Plus, Edit2 } from "lucide-react";
import { useShipment } from "../hooks/useShipment";
import { CreateShipmentDto, Shipment, ShipmentStatus } from "../types/shipment.type";
import { SHIPMENT_STATUSES, STATUS_CONFIG } from "../constants/shipment.constant";
import FormModal from "@/src/shared/components/ui/form-modal";

type Props = { open: boolean; onClose: () => void; editId: string | null };
type Form = CreateShipmentDto & { status?: ShipmentStatus };
type FieldError = Partial<Record<keyof Form, string>>;

const INITIAL: Form = {
  senderName: "", senderPhone: "", senderAddress: "",
  receiverName: "", receiverPhone: "", receiverAddress: "",
  productName: "", packageCount: 1, productType: "PARCEL",
  weightKg: 0, shippingFee: 0, serviceType: "FAST",
  notes: "", codAmount: undefined, isPaymentSender: false, isPaymentReceiver: false,
  deliveryDeadlineHours: 48,
};

function validate(form: Form): FieldError {
  const e: FieldError = {};
  if (!form.senderName.trim())        e.senderName        = "Tên người gửi không được để trống";
  if (!form.senderPhone.trim())       e.senderPhone       = "SĐT người gửi không được để trống";
  if (!form.senderAddress.trim())      e.senderAddress      = "Địa chỉ gửi không được để trống";
  if (!form.receiverName.trim())       e.receiverName       = "Tên người nhận không được để trống";
  if (!form.receiverPhone.trim())      e.receiverPhone      = "SĐT người nhận không được để trống";
  if (!form.receiverAddress.trim())    e.receiverAddress    = "Địa chỉ nhận không được để trống";
  if (form.weightKg <= 0)             e.weightKg          = "Trọng lượng phải > 0";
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
  const { useCreate, useUpdateStatus, useGetById } = useShipment();
  const { mutate: create, isPending: isCreating } = useCreate();
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateStatus();
  const { data } = useGetById(editId ?? undefined);

  const [form, setForm]           = useState<Form>(INITIAL);
  const [errors, setErrors]       = useState<FieldError>({});
  const [submitted, setSubmitted]  = useState(false);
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
    if (data?.data && editId) {
      const s: Shipment = data.data;
      setForm({
        senderName:           s.senderName,
        senderPhone:          s.senderPhone,
        senderAddress:        s.senderAddress,
        senderRegionProvince:  s.senderRegionProvince,
        senderRegionWard:     s.senderRegionWard,
        receiverName:         s.receiverName,
        receiverPhone:        s.receiverPhone,
        receiverAddress:      s.receiverAddress,
        receiverRegionProvince: s.receiverRegionProvince,
        receiverRegionWard:   s.receiverRegionWard,
        productName:          s.productName ?? "",
        productType:          s.productType ?? "PARCEL",
        weightKg:             s.weightKg,
        shippingFee:          s.shippingFee,
        serviceType:          s.serviceType ?? "FAST",
        notes:                s.notes,
        codAmount:            s.codAmount,
        declaredValue:        s.declaredValue,
        lengthCm:             s.lengthCm,
        widthCm:              s.widthCm,
        heightCm:             s.heightCm,
        totalOrderValue:      s.totalOrderValue,
        packageCount:         s.packageCount ?? 1,
        deliveryDeadlineHours: 48,
        isPaymentSender:      s.isPaymentSender,
        isPaymentReceiver:    s.isPaymentReceiver,
        status:               s.status,
      });
    }
  }, [data, editId]);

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

    // Strip status from create payload (not part of CreateShipmentDto)
    const { status: _status, ...createPayload } = form as Form & { status?: string };

    if (editId) {
      updateStatus(
        { id: editId, data: { newStatus: form.status as ShipmentStatus, note: form.notes } },
        { onSuccess: onClose },
      );
    } else {
      create(createPayload as CreateShipmentDto, { onSuccess: onClose });
    }
  };

  const footer = (
    <>
      <button
        onClick={onClose}
        disabled={isLoading}
        className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
      >
        Huỷ
      </button>
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 active:scale-95 disabled:opacity-60"
      >
        {isLoading
          ? "Đang lưu..."
          : editId
            ? <><Edit2 className="h-4 w-4" />Cập nhật</>
            : <><Plus className="h-4 w-4" />Tạo vận đơn</>}
      </button>
    </>
  );

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={editId ? "Cập nhật vận đơn" : "Tạo vận đơn mới"}
      icon={editId ? <Edit2 className="h-4 w-4" /> : <Package className="h-4 w-4" />}
      footer={footer}
      maxWidth="max-w-2xl"
    >
      {/* ── Người gửi ── */}
      <SectionTitle>Thông tin người gửi</SectionTitle>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Tên người gửi" error={errors.senderName}>
          <input
            ref={firstRef}
            placeholder="Họ tên người gửi"
            className={cls(errors.senderName)}
            value={form.senderName}
            onChange={(e) => set("senderName", e.target.value)}
          />
        </Field>
        <Field label="SĐT người gửi" error={errors.senderPhone}>
          <input
            placeholder="0901234567"
            className={cls(errors.senderPhone)}
            value={form.senderPhone}
            onChange={(e) => set("senderPhone", e.target.value)}
          />
        </Field>
      </div>
      <Field label="Địa chỉ gửi" error={errors.senderAddress}>
        <input
          placeholder="Số nhà, đường, quận, tỉnh/TP"
          className={cls(errors.senderAddress)}
          value={form.senderAddress}
          onChange={(e) => set("senderAddress", e.target.value)}
        />
      </Field>

      {/* ── Người nhận ── */}
      <SectionTitle>Thông tin người nhận</SectionTitle>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Tên người nhận" error={errors.receiverName}>
          <input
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

      {/* ── Hàng hoá ── */}
      <SectionTitle>Thông tin hàng hoá</SectionTitle>
      <div className="grid grid-cols-3 gap-3">
        <Field label="Loại hàng" error={undefined}>
          <select
            className={cls()}
            value={form.productType}
            onChange={(e) => set("productType", e.target.value)}
          >
            {["DOCUMENT","PARCEL","FRAGILE","BULKY","FOOD","ELECTRONICS"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Tên hàng hoá">
          <input
            placeholder="VD: Laptop Dell XPS..."
            className={cls()}
            value={form.productName ?? ""}
            onChange={(e) => set("productName", e.target.value)}
          />
        </Field>
        <Field label="Số kiện">
          <input
            type="number"
            min={1}
            placeholder="1"
            className={cls()}
            value={form.packageCount ?? 1}
            onChange={(e) => set("packageCount", Number(e.target.value))}
          />
        </Field>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Field label="Trọng lượng (kg)" error={errors.weightKg}>
          <input
            type="number"
            min={0}
            step={0.1}
            placeholder="0.0"
            className={cls(errors.weightKg)}
            value={form.weightKg || ""}
            onChange={(e) => set("weightKg", Number(e.target.value))}
          />
        </Field>
        <Field label="Phí vận chuyển (₫)">
          <input
            type="number"
            min={0}
            placeholder="0"
            className={cls()}
            value={form.shippingFee || ""}
            onChange={(e) => set("shippingFee", Number(e.target.value))}
          />
        </Field>
        <Field label="Tiền COD (₫)">
          <input
            type="number"
            min={0}
            placeholder="0"
            className={cls()}
            value={form.codAmount ?? ""}
            onChange={(e) => set("codAmount", Number(e.target.value) || undefined)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <Field label="Dài (cm)">
          <input type="number" min={0} placeholder="0" className={cls()} value={form.lengthCm ?? ""} onChange={(e) => set("lengthCm", Number(e.target.value))} />
        </Field>
        <Field label="Rộng (cm)">
          <input type="number" min={0} placeholder="0" className={cls()} value={form.widthCm ?? ""} onChange={(e) => set("widthCm", Number(e.target.value))} />
        </Field>
        <Field label="Cao (cm)">
          <input type="number" min={0} placeholder="0" className={cls()} value={form.heightCm ?? ""} onChange={(e) => set("heightCm", Number(e.target.value))} />
        </Field>
        <Field label="Giá trị khai (₫)">
          <input type="number" min={0} placeholder="0" className={cls()} value={form.declaredValue ?? ""} onChange={(e) => set("declaredValue", Number(e.target.value))} />
        </Field>
      </div>

      {/* ── Thanh toán ── */}
      <SectionTitle>Thanh toán</SectionTitle>
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 text-blue-500"
            checked={form.isPaymentSender}
            onChange={(e) => set("isPaymentSender", e.target.checked)}
          />
          Người gửi trả phí
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 text-blue-500"
            checked={form.isPaymentReceiver}
            onChange={(e) => set("isPaymentReceiver", e.target.checked)}
          />
          Người nhận trả phí
        </label>
      </div>

      {/* ── Ghi chú & Trạng thái ── */}
      <Field label="Ghi chú">
        <textarea
          placeholder="Hàng dễ vỡ, yêu cầu đặc biệt..."
          rows={2}
          className={cls() + " resize-none"}
          value={form.notes ?? ""}
          onChange={(e) => set("notes", e.target.value)}
        />
      </Field>

      {editId && form.status && (
        <Field label="Trạng thái" error={errors.status}>
          <select
            className={cls(errors.status)}
            value={form.status}
            onChange={(e) => set("status", e.target.value as ShipmentStatus)}
          >
            {SHIPMENT_STATUSES.map((s: ShipmentStatus) => (
              <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
            ))}
          </select>
        </Field>
      )}
    </FormModal>
  );
}
