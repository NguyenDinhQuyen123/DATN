"use client";

import { useMemo } from "react";

type Props = {
  value?: string;
  onChange?: (notes: string) => void;
};

const OPTIONS = [
  "Cho khách thử hàng",
  "Cho khách xem hàng, không cho thử",
  "Hàng dễ vỡ, vui lòng nhẹ tay",
  "Giao hàng một phần, nhận lại sản phẩm từ khách",
  "Không giao được liên hệ SĐT shop, không tự ý hủy đơn",
  "Gọi điện thoại cho khách trước khi giao",
  "Giao hàng vào giờ hành chính",
  "Không cho xem hàng",
  "Khác",
];

export default function NoteChecklist({ value = "", onChange }: Props) {
  // ✔ FIX PARSE (KHÔNG DÙNG "; " CỨNG)
  const parsed = useMemo(() => {
    const arr = value
      ? value.split(";").map((i) => i.trim()).filter(Boolean)
      : [];

    const other = arr.find((i) => i.startsWith("Khác:"));

    return {
      selected: arr
        .filter((i) => !i.startsWith("Khác:"))
        .concat(other ? ["Khác"] : []),

      otherText: other ? other.replace("Khác:", "").trim() : "",
    };
  }, [value]);

  // ✔ BUILD NOTES
  const buildNotes = (list: string[], other: string) => {
    const base = list.filter((i) => i !== "Khác");

    return base
      .concat(other.trim() ? [`Khác: ${other.trim()}`] : [])
      .join("; ");
  };

  // ✔ FIX TOGGLE (QUAN TRỌNG NHẤT)
  const toggle = (item: string) => {
    const isChecked = parsed.selected.includes(item);

    let updated: string[] = [];

    if (isChecked) {
      updated = parsed.selected.filter((i) => i !== item);
    } else {
      updated = [...parsed.selected, item];
    }

    const notes = buildNotes(updated, parsed.otherText);
    onChange?.(notes);
  };

  const handleOtherChange = (text: string) => {
    const notes = buildNotes(parsed.selected, text);
    onChange?.(notes);
  };

  const showOtherInput = parsed.selected.includes("Khác");

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm space-y-2">
      <h2 className="font-semibold text-xl">Ghi chú</h2>

      {OPTIONS.map((item) => (
        <div key={item}>
          <label className="flex gap-2 items-start">
            <input
              type="checkbox"
              checked={parsed.selected.includes(item)}
              onChange={() => toggle(item)}
            />
            <span>{item}</span>
          </label>

          {item === "Khác" && showOtherInput && (
            <input
              type="text"
              value={parsed.otherText}
              onChange={(e) => handleOtherChange(e.target.value)}
              placeholder="Nhập ghi chú khác..."
              className="mt-2 ml-6 w-full border rounded-lg px-3 py-2 outline-none"
            />
          )}
        </div>
      ))}
    </div>
  );
}