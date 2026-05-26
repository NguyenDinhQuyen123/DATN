"use client";

import { useEffect, useRef, useState } from "react";

import {
  Package,
  Edit2,
  User,
  MapPin,
  Box,
  Settings,
} from "lucide-react";

import {
  CreateShipmentDto,
  Shipment,
  ShipmentStatus,
} from "../../types/shipment.type";

import { useShipment } from "../../hooks/useShipment";

import SenderTab from "./Sections/SenderTab";
import ReceiverTab from "./Sections/ReceiverTab";
import GoodsTab from "./Sections/GoodsTab";
import OtherTab from "./Sections/OtherTab";

type Props = {
  open: boolean;
  onClose: () => void;
  editId: string | null;
};

export type Form = CreateShipmentDto & {
  status?: ShipmentStatus;
};

export type FieldError =
  Partial<Record<keyof Form, string>>;

type TabId =
  | "sender"
  | "receiver"
  | "goods"
  | "other";

const TABS = [
  {
    id: "sender" as TabId,
    label: "Người gửi",
    icon: <User className="h-4 w-4" />,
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

const INITIAL: Form = {
  senderName: "",
  senderPhone: "",
  senderAddress: "",

  receiverName: "",
  receiverPhone: "",
  receiverAddress: "",

  productName: "",
  packageCount: 1,
  productType: "PARCEL",

  weightKg: 0,
  shippingFee: 0,

  serviceType: "FAST",

  notes: "",

  codAmount: undefined,

  isPaymentSender: false,
  isPaymentReceiver: false,

  deliveryDeadlineHours: undefined,
  productImageUrl: undefined,
};

function validate(form: Form): FieldError {
  const e: FieldError = {};

  if (!form.senderName.trim()) {
    e.senderName =
      "Tên người gửi không được để trống";
  }

  if (!form.senderPhone.trim()) {
    e.senderPhone =
      "SĐT người gửi không được để trống";
  }

  if (!form.senderAddress.trim()) {
    e.senderAddress =
      "Địa chỉ gửi không được để trống";
  }

  if (!form.receiverName.trim()) {
    e.receiverName =
      "Tên người nhận không được để trống";
  }

  if (!form.receiverPhone.trim()) {
    e.receiverPhone =
      "SĐT người nhận không được để trống";
  }

  if (!form.receiverAddress.trim()) {
    e.receiverAddress =
      "Địa chỉ nhận không được để trống";
  }

  if (form.weightKg <= 0) {
    e.weightKg =
      "Trọng lượng phải > 0";
  }

  return e;
}

export default function AdminShipmentFormModal({
  open,
  onClose,
  editId,
}: Props) {
  const {
    useCreate,
    useUpdateStatus,
    useGetById,
  } = useShipment();

  const {
    mutate: create,
    isPending: isCreating,
  } = useCreate();

  const {
    mutate: updateStatus,
    isPending: isUpdating,
  } = useUpdateStatus();

  const { data } =
    useGetById(editId ?? undefined);

  const [form, setForm] =
    useState<Form>(INITIAL);

  const [errors, setErrors] =
    useState<FieldError>({});

  const [activeTab, setActiveTab] =
    useState<TabId>("sender");

  const firstRef =
    useRef<HTMLInputElement>(null);

  const isLoading =
    isCreating || isUpdating;

  useEffect(() => {
    if (data?.data && editId) {
      const s: Shipment = data.data;

      setForm({
        ...INITIAL,
        ...s,
        status: s.status,
      });
    }
  }, [data, editId]);

  const handleSubmit = () => {
    const errs = validate(form);

    setErrors(errs);

    if (Object.keys(errs).length) {
      return;
    }

    const {
      status: _status,
      ...rest
    } = form;

    if (editId) {
      updateStatus(
        {
          id: editId,
          data: {
            newStatus:
              form.status as ShipmentStatus,
            note: form.notes,
          },
        },
        {
          onSuccess: onClose,
        }
      );

      return;
    }

    create(rest, {
      onSuccess: onClose,
    });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="flex w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2 text-slate-700">

            {editId ? (
              <Edit2 className="h-4 w-4" />
            ) : (
              <Package className="h-4 w-4" />
            )}

            <span className="text-base font-semibold">
              {editId
                ? "Cập nhật vận đơn"
                : "Tạo vận đơn mới"}
            </span>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-100 px-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() =>
                setActiveTab(tab.id)
              }
              className={`flex items-center gap-2 px-4 py-3 text-sm transition ${
                activeTab === tab.id
                  ? "border-b-2 border-blue-500 text-blue-600"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="flex flex-col gap-4">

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
              <ReceiverTab
                form={form}
                errors={errors}
                firstRef={firstRef}
                setForm={setForm}
/>
            )}

            {activeTab === "other" && (
              <OtherTab
                form={form}
                errors={errors}
                editId={editId}
                setForm={setForm}
              />
            )}

          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-6 py-4">

          <button
            onClick={onClose}
            disabled={isLoading}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm hover:bg-slate-50"
          >
            Huỷ
          </button>

          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-600"
          >
            {isLoading
              ? "Đang lưu..."
              : editId
              ? "Cập nhật"
              : "Tạo vận đơn"}
          </button>

        </div>
      </div>
    </div>
  );
}