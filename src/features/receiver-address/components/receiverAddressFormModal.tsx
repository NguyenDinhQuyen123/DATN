"use client";

import { useEffect, useRef, useState } from "react";

import FormModal from "@/src/shared/components/ui/form-modal";

import {
  useReceiverAddress,
  useCreateReceiverAddress,
  useUpdateReceiverAddress,
} from "../hooks/useReceiverAddress";

import type { CreateReceiverAddressRequest } from "../types/receiverAddress.type";

type Props = {
  open: boolean;
  onClose: () => void;
  editId: string | null;
};

const INITIAL_FORM: CreateReceiverAddressRequest = {
  storeName: "",
  name: "",
  contacts: "",
  company: "",
  country: "Vietnam",
  regionProvince: "",
  regionWard: "",
  area: "",
  address: "",
  originalAddress: "",
  defaultAddress: false,
  notes: "",
  regionProvinceCode: "",
  regionWardCode: "",
  areaCode: "",
};

export default function ReceiverAddressFormModal({ open, onClose, editId }: Props) {
  const { data, isLoading: isFetching } = useReceiverAddress(editId ?? undefined);
  const { mutate: create, isPending: isCreating } = useCreateReceiverAddress();
  const { mutate: update, isPending: isUpdating } = useUpdateReceiverAddress();

  const isLoading = isCreating || isUpdating || isFetching;
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<CreateReceiverAddressRequest>(() => {
    if (!editId || !data) return INITIAL_FORM;
    return {
      storeName: data.storeName ?? "",
      name: data.name ?? "",
      contacts: data.contacts ?? "",
      company: data.company ?? "",
      country: data.country ?? "Vietnam",
      regionProvince: data.regionProvince ?? "",
      regionWard: data.regionWard ?? "",
      area: data.area ?? "",
      address: data.address ?? "",
      originalAddress: data.originalAddress ?? "",
      defaultAddress: data.defaultAddress ?? false,
      notes: data.notes ?? "",
      regionProvinceCode: data.regionProvinceCode ?? "",
      regionWardCode: data.regionWardCode ?? "",
      areaCode: data.areaCode ?? "",
    };
  });

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => firstInputRef.current?.focus(), 100);
    return () => clearTimeout(t);
  }, [open]);

  const set = <K extends keyof CreateReceiverAddressRequest>(
    key: K,
    value: CreateReceiverAddressRequest[K]
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = () => {
    if (editId) {
      update({ id: editId, data: form }, { onSuccess: onClose });
    } else {
      create(form, { onSuccess: onClose });
    }
  };

  if (!open) return null;


  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={editId ? "Cập nhật địa chỉ" : "Thêm địa chỉ"}
      footer={
        <>
          <button onClick={onClose} disabled={isLoading}>
            Huỷ
          </button>

          <button onClick={handleSubmit} disabled={isLoading}>
            {isLoading
              ? "Đang lưu..."
              : editId
              ? "Cập nhật"
              : "Thêm mới"}
          </button>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-4">
        <input
          ref={firstInputRef}
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Tên người nhận"
          className="input"
        />

        <input
          value={form.contacts}
          onChange={(e) => set("contacts", e.target.value)}
          placeholder="SĐT"
          className="input"
        />

        <input
          value={form.storeName}
          onChange={(e) => set("storeName", e.target.value)}
          placeholder="Cửa hàng"
          className="input"
        />

        <input
          value={form.company}
          onChange={(e) => set("company", e.target.value)}
          placeholder="Công ty"
          className="input"
        />

        <input
          className="col-span-2 input"
          value={form.address}
          onChange={(e) => set("address", e.target.value)}
          placeholder="Địa chỉ"
        />

        <label className="col-span-2 flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.defaultAddress}
            onChange={(e) =>
              set("defaultAddress", e.target.checked)
            }
          />
          Đặt mặc định
        </label>
      </div>
    </FormModal>
  );
}