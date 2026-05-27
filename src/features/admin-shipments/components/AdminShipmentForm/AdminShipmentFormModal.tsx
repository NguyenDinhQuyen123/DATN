"use client";

import { useEffect, useRef, useState } from "react";
import SenderTab from "./Sections/SenderTab";
import {
  Package,
  Edit2,
  MapPin,
  Box,
  Settings,
  ArrowRight,
} from "lucide-react";

import {
  CreateShipmentDto,
  Shipment,
  ShipmentStatus,
} from "../../types/shipment.type";

import { useShipment } from "../../hooks/useShipment";

import ReceiverTab from "./Sections/ReceiverTab";
import GoodsTab from "./Sections/GoodsTab";
import OtherTab from "./Sections/OtherTab";
import Pricing from "./Sections/PricingTab";

/* ================= TYPES ================= */

type Props = {
  open: boolean;
  onClose: () => void;
  editId: string | null;
};

export type Form = CreateShipmentDto & {
  status?: ShipmentStatus;
};

export type FieldError = Partial<Record<keyof Form, string>>;

type TabId = "sender" | "receiver" | "goods" | "other";

/* ================= TABS ================= */

const TABS = [
  {
    id: "sender" as TabId,
    label: "Người gửi",
    icon: <Edit2 className="h-4 w-4" />,
  },
  {
    id: "receiver" as TabId,
    label: "Người nhận",
    icon: <MapPin className="h-4 w-4" />,
  },
  {
    id: "goods" as TabId,
    label: "Hàng hoá",
    icon: <Box className="h-4 w-4" />,
  },
  {
    id: "other" as TabId,
    label: "Khác",
    icon: <Settings className="h-4 w-4" />,
  },
];

/* ================= INITIAL FORM ================= */

const INITIAL: Form = {
  senderName: "",
  senderPhone: "",
  senderAddress: "",
  senderRegionProvince: undefined,
  senderRegionWard: undefined,

  receiverName: "",
  receiverPhone: "",
  receiverAddress: "",
  receiverRegionProvince: undefined,
  receiverRegionWard: undefined,

  productName: "",
  packageCount: 1,
  productType: "PARCEL",

  weightKg: null,

  shippingFee: 0,
  serviceType: "STANDARD",

  notes: "",

  codAmount: undefined,
  declaredValue: undefined,
  declaredValuePercentage: undefined,
  declaredValueFee: undefined,

  lengthCm: null,
  widthCm: null,
  heightCm: null,

  totalOrderValue: 0,

  senderLatitude: undefined,
  senderLongitude: undefined,
  receiverLatitude: undefined,
  receiverLongitude: undefined,

  productImageUrl: null,
  productCode: undefined,

  isPaymentSender: false,
  isPaymentReceiver: false,

  deliveryDeadlineHours: undefined,
  storeShipmentCode: undefined,
};

/* ================= VALIDATION ================= */

function validate(form: Form): FieldError {
  const e: FieldError = {};

  if (!form.receiverName?.trim()) {
    e.receiverName = "Tên người nhận không được để trống";
  }

  if (!form.receiverPhone?.trim()) {
    e.receiverPhone = "SĐT người nhận không được để trống";
  }

  if (!form.receiverAddress?.trim()) {
    e.receiverAddress = "Địa chỉ nhận không được để trống";
  }

  if (form.weightKg == null || form.weightKg <= 0) {
    e.weightKg = "Trọng lượng phải > 0";
  }

  return e;
}

/* ================= COMPONENT ================= */

export default function AdminShipmentFormModal({
  open,
  onClose,
  editId,
}: Props) {
  const { useCreate, useUpdateStatus, useGetById } = useShipment();

  const { mutate: create, isPending: isCreating } = useCreate();
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateStatus();

  const { data } = useGetById(editId ?? undefined);

  const [form, setForm] = useState<Form>(INITIAL);
  const [errors, setErrors] = useState<FieldError>({});
  const [activeTab, setActiveTab] = useState<TabId>("sender");

  const firstRef = useRef<HTMLInputElement>(null);

  const isLoading = isCreating || isUpdating;

  /* ================= LOAD DATA EDIT ================= */

  useEffect(() => {
    if (data?.data && editId) {
      const s: Shipment = data.data;

     setForm({
      ...INITIAL,
      ...s,
      serviceType: s.serviceType as Form["serviceType"],
      productType: s.productType as Form["productType"],
      status: s.status as ShipmentStatus,
    });
    }
  }, [data, editId]);

  /* ================= PRICING ================= */

 const handlePricingChange = (data: {
  shippingFee: number;
  deliveryDeadlineHours: number;
}) => {
  setForm((prev) => {
    if (
      prev.shippingFee === data.shippingFee &&
      prev.deliveryDeadlineHours === data.deliveryDeadlineHours
    ) {
      return prev;
    }

    return {
      ...prev,
      shippingFee: data.shippingFee,
      deliveryDeadlineHours: data.deliveryDeadlineHours,
    };
  });
};

  /* ================= SUBMIT ================= */

  const handleSubmit = () => {
    const errs = validate(form);
    setErrors(errs);

    if (Object.keys(errs).length > 0) return;

    const { status: _status, ...rest } = form;

    if (editId) {
      updateStatus(
        {
          id: editId,
          data: {
            newStatus: form.status as ShipmentStatus,
            note: form.notes,
          },
        },
        { onSuccess: onClose }
      );
      return;
    }

    create(rest, { onSuccess: onClose });
  };

  if (!open) return null;

  /* ================= UI ================= */

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="flex w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl">

        {/* HEADER */}
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div className="flex items-center gap-2">
            {editId ? (
              <Edit2 className="h-4 w-4" />
            ) : (
              <Package className="h-4 w-4" />
            )}

            <span className="font-semibold">
              {editId ? "Cập nhật vận đơn" : "Tạo vận đơn mới"}
            </span>
          </div>

          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded">
            ✕
          </button>
        </div>

        {/* TABS + FLOW */}
        <div className="flex items-center border-b px-6">
          {TABS.map((tab, idx) => (
            <div key={tab.id} className="flex items-center">
              <button
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm ${
                  activeTab === tab.id
                    ? "border-b-2 border-blue-500 text-blue-600"
                    : "text-slate-500"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>

              {idx < TABS.length - 1 && (
                <ArrowRight className="h-4 w-4 text-slate-300" />
              )}
            </div>
          ))}
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {activeTab === "sender" && (
          <SenderTab
            form={form}
            errors={errors}
            firstRef={firstRef}
            setForm={setForm}
          />
)}
          {activeTab === "receiver" && (
            <ReceiverTab
              form={form}
              errors={errors}
              firstRef={firstRef}
              setForm={setForm}
            />
          )}

          {activeTab === "goods" && (
            <GoodsTab
              form={form}
              errors={errors}
              firstRef={firstRef}
              setForm={setForm}
            />
          )}

          {activeTab === "other" && (
            <>
              <OtherTab
                form={form}
                errors={errors}
                editId={editId}
                setForm={setForm}
              />

              <div className="mt-4">
                <Pricing
                  form={form}
                  onChangePricing={handlePricingChange}
                />
              </div>
            </>
          )}
        </div>

        {/* FOOTER CHỈ Ở TAB CUỐI */}
        {activeTab === "other" && (
          <div className="flex justify-end gap-2 border-t px-6 py-4">
            <button
              onClick={onClose}
              disabled={isLoading}
              className="rounded-xl border px-4 py-2 text-sm"
            >
              Huỷ
            </button>

            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="rounded-xl bg-blue-500 px-5 py-2 text-sm font-semibold text-white"
            >
              {isLoading
                ? "Đang lưu..."
                : editId
                ? "Cập nhật"
                : "Tạo vận đơn"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}