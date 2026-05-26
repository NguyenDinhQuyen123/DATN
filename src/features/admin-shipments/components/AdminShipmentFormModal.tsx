"use client";

import { useEffect, useRef, useState } from "react";
import { Package, Plus, Edit2, ChevronDown, ChevronUp, User, MapPin, Box, Settings } from "lucide-react";
import { useShipment } from "../hooks/useShipment";
import { CreateShipmentDto, Shipment, ShipmentStatus } from "../types/shipment.type";
import { SHIPMENT_STATUSES, STATUS_CONFIG } from "../constants/shipment.constant";

type Props = { open: boolean; onClose: () => void; editId: string | null };
type Form = CreateShipmentDto & { status?: ShipmentStatus };
type FieldError = Partial<Record<keyof Form, string>>;
type TabId = "sender" | "receiver" | "goods" | "other";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "sender",   label: "Người gửi",  icon: <User className="h-4 w-4" /> },
  { id: "receiver", label: "Người nhận", icon: <MapPin className="h-4 w-4" /> },
  { id: "goods",    label: "Hàng hoá",   icon: <Box className="h-4 w-4" /> },
  { id: "other",    label: "Khác",        icon: <Settings className="h-4 w-4" /> },
];

const INITIAL: Form = {
  senderName: "", senderPhone: "", senderAddress: "",
  receiverName: "", receiverPhone: "", receiverAddress: "",
  productName: "", packageCount: 1, productType: "PARCEL",
  weightKg: 0, shippingFee: 0, serviceType: "FAST",
  notes: "", codAmount: undefined, isPaymentSender: false, isPaymentReceiver: false,
  deliveryDeadlineHours: undefined,
  productImageUrl: undefined,
};

function validate(form: Form): FieldError {
  const e: FieldError = {};
  if (!form.senderName.trim())      e.senderName      = "Tên người gửi không được để trống";
  if (!form.senderPhone.trim())     e.senderPhone     = "SĐT người gửi không được để trống";
  if (!form.senderAddress.trim())   e.senderAddress   = "Địa chỉ gửi không được để trống";
  if (!form.receiverName.trim())    e.receiverName    = "Tên người nhận không được để trống";
  if (!form.receiverPhone.trim())   e.receiverPhone   = "SĐT người nhận không được để trống";
  if (!form.receiverAddress.trim()) e.receiverAddress = "Địa chỉ nhận không được để trống";
  if (form.weightKg <= 0)           e.weightKg        = "Trọng lượng phải > 0";
  return e;
}

const TAB_ERRORS: Record<TabId, (keyof FieldError)[]> = {
  sender:   ["senderName", "senderPhone", "senderAddress"],
  receiver: ["receiverName", "receiverPhone", "receiverAddress"],
  goods:    ["weightKg"],
  other:    ["status"],
};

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

export default function AdminShipmentFormModal({ open, onClose, editId }: Props) {
  const { useCreate, useUpdateStatus, useGetById } = useShipment();
  const { mutate: create, isPending: isCreating } = useCreate();
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateStatus();
  const { data } = useGetById(editId ?? undefined);

  const [form, setForm]           = useState<Form>(INITIAL);
  const [errors, setErrors]       = useState<FieldError>({});
  const [submitted, setSubmitted]  = useState(false);
  const [activeTab, setActiveTab]  = useState<TabId>("sender");
  const firstRef = useRef<HTMLInputElement>(null);
  const isLoading = isCreating || isUpdating;

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setForm(INITIAL); setErrors({}); setSubmitted(false); setActiveTab("sender");
      }, 200);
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
        senderName:              s.senderName,
        senderPhone:             s.senderPhone,
        senderAddress:           s.senderAddress,
        senderRegionProvince:    s.senderRegionProvince,
        senderRegionWard:        s.senderRegionWard,
        receiverName:            s.receiverName,
        receiverPhone:           s.receiverPhone,
        receiverAddress:         s.receiverAddress,
        receiverRegionProvince:  s.receiverRegionProvince,
        receiverRegionWard:      s.receiverRegionWard,
        productName:             s.productName ?? "",
        productType:             s.productType ?? "PARCEL",
        weightKg:                s.weightKg,
        shippingFee:             s.shippingFee,
        serviceType:             s.serviceType ?? "FAST",
        notes:                   s.notes,
        codAmount:               s.codAmount,
        declaredValue:           s.declaredValue,
        declaredValuePercentage: s.declaredValuePercentage,
        declaredValueFee:        s.declaredValueFee,
        lengthCm:                s.lengthCm,
        widthCm:                 s.widthCm,
        heightCm:                s.heightCm,
        totalOrderValue:         s.totalOrderValue,
        packageCount:            s.packageCount ?? 1,
        deliveryDeadlineHours:   s.deliveryDeadlineHours ?? undefined,
        productImageUrl:         s.productImageUrl ?? undefined,
        productCode:             s.productCode,
        senderLatitude:          s.senderLatitude,
        senderLongitude:         s.senderLongitude,
        receiverLatitude:        s.receiverLatitude,
        receiverLongitude:       s.receiverLongitude,
        isPaymentSender:         s.isPaymentSender,
        isPaymentReceiver:       s.isPaymentReceiver,
        storeShipmentCode:       s.storeShipmentCode,
        status:                  s.status,
      });
    }
  }, [data, editId]);

  useEffect(() => {
    if (submitted) setErrors(validate(form));
  }, [form, submitted]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setForm((p) => ({ ...p, [k]: v }));

  const hasTabError = (tab: TabId) =>
    TAB_ERRORS[tab].some((k) => !!errors[k]);

  const handleSubmit = () => {
    setSubmitted(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      // Jump to the first tab that has an error
      const firstErrTab = TABS.find((t) => TAB_ERRORS[t.id].some((k) => !!errs[k]));
      if (firstErrTab) setActiveTab(firstErrTab.id);
      return;
    }

    const { status: _status, ...rest } = form as Form & { status?: string };

    const createPayload: CreateShipmentDto = {
      senderName:    rest.senderName,
      senderPhone:   rest.senderPhone,
      senderAddress: rest.senderAddress,
      receiverName:  rest.receiverName,
      receiverPhone: rest.receiverPhone,
      receiverAddress: rest.receiverAddress,
      weightKg:      rest.weightKg,

      senderRegionProvince:    rest.senderRegionProvince?.trim()    || undefined,
      senderRegionWard:        rest.senderRegionWard?.trim()        || undefined,
      receiverRegionProvince:  rest.receiverRegionProvince?.trim()  || undefined,
      receiverRegionWard:      rest.receiverRegionWard?.trim()      || undefined,
      productName:             rest.productName?.trim()             || undefined,
      productType:             rest.productType                     || undefined,
      packageCount:            rest.packageCount                    || undefined,
      serviceType:             rest.serviceType                     || undefined,
      notes:                   rest.notes?.trim()                   || undefined,
      shippingFee:             rest.shippingFee                     || undefined,
      codAmount:               rest.codAmount                       || undefined,
      declaredValue:           rest.declaredValue                   || undefined,
      declaredValuePercentage: rest.declaredValuePercentage         || undefined,
      declaredValueFee:        rest.declaredValueFee                || undefined,
      lengthCm:                rest.lengthCm                        || undefined,
      widthCm:                 rest.widthCm                         || undefined,
      heightCm:                rest.heightCm                        || undefined,
      totalOrderValue:         rest.totalOrderValue                 || undefined,
      senderLatitude:          rest.senderLatitude                  || undefined,
      senderLongitude:         rest.senderLongitude                 || undefined,
      receiverLatitude:        rest.receiverLatitude                || undefined,
      receiverLongitude:       rest.receiverLongitude               || undefined,
      productCode:             rest.productCode?.trim()             || undefined,
      storeShipmentCode:       rest.storeShipmentCode?.trim()       || undefined,
      isPaymentSender:         rest.isPaymentSender,
      isPaymentReceiver:       rest.isPaymentReceiver,
      deliveryDeadlineHours:   rest.deliveryDeadlineHours           || undefined,
      productImageUrl:         rest.productImageUrl?.trim()         || undefined,
    };

    if (editId) {
      updateStatus(
        { id: editId, data: { newStatus: form.status as ShipmentStatus, note: form.notes } },
        { onSuccess: onClose },
      );
    } else {
      create(createPayload, { onSuccess: onClose });
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="flex w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl">

        {/* ── Header ── */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2 text-slate-700">
            {editId ? <Edit2 className="h-4 w-4" /> : <Package className="h-4 w-4" />}
            <span className="text-base font-semibold">
              {editId ? "Cập nhật vận đơn" : "Tạo vận đơn mới"}
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            ✕
          </button>
        </div>

        {/* ── Tabs ── */}
        <div className="flex border-b border-slate-100 px-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition ${
                activeTab === tab.id
                  ? "border-b-2 border-blue-500 text-blue-600"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab.icon}
              {tab.label}
              {hasTabError(tab.id) && (
                <span className="absolute right-1.5 top-2.5 h-1.5 w-1.5 rounded-full bg-red-500" />
              )}
            </button>
          ))}
        </div>

        {/* ── Tab content ── */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="flex flex-col gap-4">

            {/* TAB: Người gửi */}
            {activeTab === "sender" && (
              <>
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
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Tỉnh/TP gửi">
                    <input
                      placeholder="Tỉnh / Thành phố"
                      className={cls()}
                      value={form.senderRegionProvince ?? ""}
                      onChange={(e) => set("senderRegionProvince", e.target.value || undefined)}
                    />
                  </Field>
                  <Field label="Phường/Xã gửi">
                    <input
                      placeholder="Phường / Xã"
                      className={cls()}
                      value={form.senderRegionWard ?? ""}
                      onChange={(e) => set("senderRegionWard", e.target.value || undefined)}
                    />
                  </Field>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Vĩ độ gửi">
                    <input
                      type="number" placeholder="10.762..." className={cls()}
                      value={form.senderLatitude ?? ""}
                      onChange={(e) => set("senderLatitude", Number(e.target.value) || undefined)}
                    />
                  </Field>
                  <Field label="Kinh độ gửi">
                    <input
                      type="number" placeholder="106.660..." className={cls()}
                      value={form.senderLongitude ?? ""}
                      onChange={(e) => set("senderLongitude", Number(e.target.value) || undefined)}
                    />
                  </Field>
                </div>
              </>
            )}

            {/* TAB: Người nhận */}
            {activeTab === "receiver" && (
              <>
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
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Tỉnh/TP nhận">
                    <input
                      placeholder="Tỉnh / Thành phố"
                      className={cls()}
                      value={form.receiverRegionProvince ?? ""}
                      onChange={(e) => set("receiverRegionProvince", e.target.value || undefined)}
                    />
                  </Field>
                  <Field label="Phường/Xã nhận">
                    <input
                      placeholder="Phường / Xã"
                      className={cls()}
                      value={form.receiverRegionWard ?? ""}
                      onChange={(e) => set("receiverRegionWard", e.target.value || undefined)}
                    />
                  </Field>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Vĩ độ nhận">
                    <input
                      type="number" placeholder="10.762..." className={cls()}
                      value={form.receiverLatitude ?? ""}
                      onChange={(e) => set("receiverLatitude", Number(e.target.value) || undefined)}
                    />
                  </Field>
                  <Field label="Kinh độ nhận">
                    <input
                      type="number" placeholder="106.660..." className={cls()}
                      value={form.receiverLongitude ?? ""}
                      onChange={(e) => set("receiverLongitude", Number(e.target.value) || undefined)}
                    />
                  </Field>
                </div>
              </>
            )}

            {/* TAB: Hàng hoá */}
            {activeTab === "goods" && (
              <>
                <div className="grid grid-cols-3 gap-3">
                  <Field label="Loại hàng">
                    <select
                      className={cls()}
                      value={form.productType ?? ""}
                      onChange={(e) => set("productType", e.target.value)}
                    >
                      <option value="">-- Chọn loại --</option>
                      {["DOCUMENT", "PARCEL", "FRAGILE", "BULKY", "FOOD", "ELECTRONICS"].map((t) => (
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
                      type="number" min={1} placeholder="1" className={cls()}
                      value={form.packageCount ?? ""}
                      onChange={(e) => set("packageCount", Number(e.target.value) || undefined)}
                    />
                  </Field>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <Field label="Trọng lượng (kg)" error={errors.weightKg}>
                    <input
                      type="number" min={0} step={0.1} placeholder="0.0"
                      className={cls(errors.weightKg)}
                      value={form.weightKg || ""}
                      onChange={(e) => set("weightKg", Number(e.target.value))}
                    />
                  </Field>
                  <Field label="Phí vận chuyển (₫)">
                    <input
                      type="number" min={0} placeholder="0" className={cls()}
                      value={form.shippingFee || ""}
                      onChange={(e) => set("shippingFee", Number(e.target.value) || undefined)}
                    />
                  </Field>
                  <Field label="Tiền COD (₫)">
                    <input
                      type="number" min={0} placeholder="0" className={cls()}
                      value={form.codAmount ?? ""}
                      onChange={(e) => set("codAmount", Number(e.target.value) || undefined)}
                    />
                  </Field>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  <Field label="Dài (cm)">
                    <input type="number" min={0} placeholder="0" className={cls()}
                      value={form.lengthCm ?? ""}
                      onChange={(e) => set("lengthCm", Number(e.target.value) || undefined)}
                    />
                  </Field>
                  <Field label="Rộng (cm)">
                    <input type="number" min={0} placeholder="0" className={cls()}
                      value={form.widthCm ?? ""}
                      onChange={(e) => set("widthCm", Number(e.target.value) || undefined)}
                    />
                  </Field>
                  <Field label="Cao (cm)">
                    <input type="number" min={0} placeholder="0" className={cls()}
                      value={form.heightCm ?? ""}
                      onChange={(e) => set("heightCm", Number(e.target.value) || undefined)}
                    />
                  </Field>
                  <Field label="Giá trị khai (₫)">
                    <input type="number" min={0} placeholder="0" className={cls()}
                      value={form.declaredValue ?? ""}
                      onChange={(e) => set("declaredValue", Number(e.target.value) || undefined)}
                    />
                  </Field>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Mã hàng (SKU)">
                    <input
                      placeholder="SKU-001"
                      className={cls()}
                      value={form.productCode ?? ""}
                      onChange={(e) => set("productCode", e.target.value || undefined)}
                    />
                  </Field>
                  <Field label="URL hình ảnh sản phẩm">
                    <input
                      type="text"
                      placeholder="https://... (không bắt buộc)"
                      className={cls()}
                      value={form.productImageUrl ?? ""}
                      onChange={(e) => set("productImageUrl", e.target.value || undefined)}
                    />
                  </Field>
                </div>
              </>
            )}

            {/* TAB: Khác */}
            {activeTab === "other" && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Dịch vụ vận chuyển">
                    <select
                      className={cls()}
                      value={form.serviceType ?? ""}
                      onChange={(e) => set("serviceType", e.target.value || undefined)}
                    >
                      <option value="">-- Chọn dịch vụ --</option>
                      {["FAST", "STANDARD", "ECONOMY"].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Thời gian giao hàng (giờ)">
                    <input
                      type="number" min={0} placeholder="Không bắt buộc" className={cls()}
                      value={form.deliveryDeadlineHours ?? ""}
                      onChange={(e) => set("deliveryDeadlineHours", Number(e.target.value) || undefined)}
                    />
                  </Field>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <Field label="Giá trị đơn hàng (₫)">
                    <input type="number" min={0} placeholder="0" className={cls()}
                      value={form.totalOrderValue ?? ""}
                      onChange={(e) => set("totalOrderValue", Number(e.target.value) || undefined)}
                    />
                  </Field>
                  <Field label="% phí khai giá">
                    <input type="number" min={0} step={0.1} placeholder="0" className={cls()}
                      value={form.declaredValuePercentage ?? ""}
                      onChange={(e) => set("declaredValuePercentage", Number(e.target.value) || undefined)}
                    />
                  </Field>
                  <Field label="Phí khai giá (₫)">
                    <input type="number" min={0} placeholder="0" className={cls()}
                      value={form.declaredValueFee ?? ""}
                      onChange={(e) => set("declaredValueFee", Number(e.target.value) || undefined)}
                    />
                  </Field>
                </div>
                <Field label="Mã vận đơn cửa hàng">
                  <input
                    placeholder="Mã nội bộ (không bắt buộc)"
                    className={cls()}
                    value={form.storeShipmentCode ?? ""}
                    onChange={(e) => set("storeShipmentCode", e.target.value || undefined)}
                  />
                </Field>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Thanh toán</p>
                  <div className="flex gap-6">
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-slate-300 text-blue-500"
                        checked={form.isPaymentSender}
                        onChange={(e) => set("isPaymentSender", e.target.checked)}
                      />
                      Người gửi trả phí
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-slate-300 text-blue-500"
                        checked={form.isPaymentReceiver}
                        onChange={(e) => set("isPaymentReceiver", e.target.checked)}
                      />
                      Người nhận trả phí
                    </label>
                  </div>
                </div>
                <Field label="Ghi chú">
                  <textarea
                    placeholder="Hàng dễ vỡ, yêu cầu đặc biệt..."
                    rows={3}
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
              </>
            )}

          </div>
        </div>

        {/* ── Footer ── */}
        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
          {/* Tab navigation arrows */}
          <div className="flex gap-2">
            <button
              onClick={() => {
                const idx = TABS.findIndex((t) => t.id === activeTab);
                if (idx > 0) setActiveTab(TABS[idx - 1].id);
              }}
              disabled={activeTab === "sender"}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-30"
            >
              ← Trước
            </button>
            <button
              onClick={() => {
                const idx = TABS.findIndex((t) => t.id === activeTab);
                if (idx < TABS.length - 1) setActiveTab(TABS[idx + 1].id);
              }}
              disabled={activeTab === "other"}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-30"
            >
              Tiếp →
            </button>
          </div>

          <div className="flex gap-2">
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
          </div>
        </div>
      </div>
    </div>
  );
}