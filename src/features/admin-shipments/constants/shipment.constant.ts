import { ShipmentStatus, ShipmentStatusConfig } from "../types/shipment.type";
import type { ShipmentPriority, ShipmentType } from "../types/shipment.type";
export const STATUS_ORDER_POST_OFFICE: ShipmentStatus[] = [
  "ARRIVED",
  "RECEIVED",
  "IN_TRANSIT",
  "OUT_FOR_DELIVERY",
  "DELIVERED","FAILED_DELIVERY",
  "RETURN_INITIATED","RETURNING","RETURN_COMPLETED","RETURNED","CANCELLED",
];
export const STATUS_CONFIG: Record<ShipmentStatus, ShipmentStatusConfig> = {
  ALL:              { label: "Tất cả",                dot: "bg-gray-400",   bg: "bg-gray-100",   text: "text-gray-600",  border: "border-gray-200"  },
  CREATED:           { label: "Chờ lấy hàng",        dot: "bg-slate-400",   bg: "bg-slate-100",   text: "text-slate-600",  border: "border-slate-200"  },
  COLLECTED:         { label: "Đã lấy hàng",         dot: "bg-blue-500",    bg: "bg-blue-50",     text: "text-blue-700",   border: "border-blue-200"   },
  TRANSPORTING:      { label: "Đang vận chuyển",      dot: "bg-indigo-500",  bg: "bg-indigo-50",   text: "text-indigo-700", border: "border-indigo-200" },
  ARRIVED:           { label: "Tại bưu cục",          dot: "bg-violet-500",  bg: "bg-violet-50",   text: "text-violet-700", border: "border-violet-200" },
  RECEIVED:          { label: "Đã nhận tại bưu cục",  dot: "bg-purple-500",  bg: "bg-purple-50",   text: "text-purple-700", border: "border-purple-200" },
  IN_TRANSIT:        { label: "Đang trung chuyển",     dot: "bg-cyan-500",    bg: "bg-cyan-50",     text: "text-cyan-700",   border: "border-cyan-200"   },
  OUT_FOR_DELIVERY:  { label: "Đang giao",             dot: "bg-amber-500",   bg: "bg-amber-50",    text: "text-amber-700",  border: "border-amber-200"  },
  DELIVERED:         { label: "Đã giao",               dot: "bg-emerald-500", bg: "bg-emerald-50",  text: "text-emerald-700",border: "border-emerald-200"},
  FAILED_DELIVERY:   { label: "Giao thất bại",         dot: "bg-red-500",     bg: "bg-red-50",      text: "text-red-700",    border: "border-red-200"    },
  RETURN_INITIATED:  { label: "Yêu cầu hoàn",          dot: "bg-orange-500",  bg: "bg-orange-50",   text: "text-orange-700", border: "border-orange-200" },
  RETURNING:         { label: "Đang hoàn hàng",        dot: "bg-orange-400",  bg: "bg-orange-100",  text: "text-orange-700", border: "border-orange-200" },
  RETURN_COMPLETED:  { label: "Hoàn hàng thành công",  dot: "bg-teal-500",   bg: "bg-teal-50",    text: "text-teal-700",  border: "border-teal-200"   },
  RETURNED:          { label: "Hoàn hàng",              dot: "bg-stone-500",  bg: "bg-stone-100",   text: "text-stone-700",  border: "border-stone-200"  },
  CANCELLED:         { label: "Đã huỷ",                dot: "bg-slate-300",   bg: "bg-slate-50",    text: "text-slate-500",  border: "border-slate-200"  },
};

export const PRIORITY_CONFIG: Record<ShipmentPriority, { label: string; bg: string; text: string }> = {
  STANDARD: { label: "Tiêu chuẩn", bg: "bg-slate-100",  text: "text-slate-600"  },
  EXPRESS:  { label: "Nhanh",      bg: "bg-blue-100",   text: "text-blue-700"   },
  URGENT:   { label: "Hoả tốc",   bg: "bg-red-100",    text: "text-red-700"    },
};

export const TYPE_CONFIG: Record<ShipmentType, { label: string; icon: string }> = {
  DOCUMENT:    { label: "Tài liệu",        icon: "📄" },
  PARCEL:      { label: "Bưu kiện",        icon: "📦" },
  FRAGILE:     { label: "Dễ vỡ",          icon: "🔮" },
  BULKY:       { label: "Hàng cồng kềnh", icon: "🛋️" },
  FOOD:        { label: "Thực phẩm",      icon: "🍱" },
  ELECTRONICS: { label: "Điện tử",        icon: "💻" },
};

export const SHIPMENT_STATUSES: ShipmentStatus[] = [
  "CREATED","COLLECTED","TRANSPORTING","ARRIVED","RECEIVED",
  "IN_TRANSIT","OUT_FOR_DELIVERY","DELIVERED","FAILED_DELIVERY",
  "RETURN_INITIATED","RETURNING","RETURN_COMPLETED","RETURNED","CANCELLED",
];

/** Ordered list of statuses for progress-stepper display. */
export const STATUS_ORDER: ShipmentStatus[] = [
  "CREATED",
  "COLLECTED",
  "TRANSPORTING",
  "ARRIVED",
  "RECEIVED",
  "IN_TRANSIT",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

export const SHIPMENT_PRIORITIES: ShipmentPriority[] = ["STANDARD", "EXPRESS", "URGENT"];

export const SHIPMENT_TYPES: ShipmentType[] = [
  "DOCUMENT","PARCEL","FRAGILE","BULKY","FOOD","ELECTRONICS",
];

/** Statuses that are terminal (no further transitions expected). */
export const TERMINAL_STATUSES: ShipmentStatus[] = [
  "DELIVERED", "RETURNED", "CANCELLED",
];

/** Statuses that allow cancellation. */
export const CANCELLABLE_STATUSES: ShipmentStatus[] = [
  "CREATED", "COLLECTED", "TRANSPORTING", "ARRIVED", "IN_TRANSIT", "OUT_FOR_DELIVERY",
];

/** Statuses that allow assign/reassign. */
export const ASSIGNABLE_STATUSES: ShipmentStatus[] = [
  "CREATED", "COLLECTED", "ARRIVED",
];

/** Statuses that allow dispatch (auto-assign). */
export const DISPATCHABLE_STATUSES: ShipmentStatus[] = [
  "CREATED", "COLLECTED",
];

/** Statuses that show a retry delivery option. */
export const RETRYABLE_STATUSES: ShipmentStatus[] = [
  "FAILED_DELIVERY",
];

/** Statuses that show a return option. */
export const RETURNABLE_STATUSES: ShipmentStatus[] = [
  "FAILED_DELIVERY",
];

/** Statuses that show a cancel button. */
export const SHOW_CANCEL_STATUSES: ShipmentStatus[] = [
  "CREATED", "COLLECTED", "TRANSPORTING", "ARRIVED", "IN_TRANSIT", "OUT_FOR_DELIVERY",
];

/** Statuses that are "in progress" (not terminal, not cancelled). */
export const IN_PROGRESS_STATUSES: ShipmentStatus[] = [
  "CREATED", "COLLECTED", "TRANSPORTING", "ARRIVED", "RECEIVED",
  "IN_TRANSIT", "OUT_FOR_DELIVERY", "RETURN_INITIATED", "RETURNING",
];

/** Statuses that mean the shipment is actively being delivered. */
export const DELIVERING_STATUSES: ShipmentStatus[] = [
  "OUT_FOR_DELIVERY",
];

/** Statuses that mean the shipment failed and is not yet returned. */
export const FAILED_STATUSES: ShipmentStatus[] = [
  "FAILED_DELIVERY", "RETURN_INITIATED", "RETURNING",
];
