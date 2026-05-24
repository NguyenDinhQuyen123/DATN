import { ShipmentPriority, ShipmentStatus, ShipmentStatusConfig, ShipmentType } from "../types/shipment.type";

export const STATUS_CONFIG: Record<ShipmentStatus, ShipmentStatusConfig> = {
  PENDING:    { label: "Chờ lấy hàng",       dot: "bg-slate-400",   bg: "bg-slate-100",   text: "text-slate-600",  border: "border-slate-200"  },
  PICKED_UP:  { label: "Đã lấy hàng",        dot: "bg-blue-500",    bg: "bg-blue-50",     text: "text-blue-700",   border: "border-blue-200"   },
  IN_TRANSIT: { label: "Đang vận chuyển",     dot: "bg-indigo-500",  bg: "bg-indigo-50",   text: "text-indigo-700", border: "border-indigo-200" },
  AT_POST:    { label: "Tại bưu cục",         dot: "bg-violet-500",  bg: "bg-violet-50",   text: "text-violet-700", border: "border-violet-200" },
  DELIVERING: { label: "Đang giao",           dot: "bg-amber-500",   bg: "bg-amber-50",    text: "text-amber-700",  border: "border-amber-200"  },
  DELIVERED:  { label: "Đã giao",             dot: "bg-emerald-500", bg: "bg-emerald-50",  text: "text-emerald-700",border: "border-emerald-200"},
  FAILED:     { label: "Giao thất bại",       dot: "bg-red-500",     bg: "bg-red-50",      text: "text-red-700",    border: "border-red-200"    },
  RETURNED:   { label: "Hoàn hàng",           dot: "bg-orange-500",  bg: "bg-orange-50",   text: "text-orange-700", border: "border-orange-200" },
  CANCELLED:  { label: "Đã huỷ",             dot: "bg-slate-300",   bg: "bg-slate-50",    text: "text-slate-500",  border: "border-slate-200"  },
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
  "PENDING","PICKED_UP","IN_TRANSIT","AT_POST","DELIVERING","DELIVERED","FAILED","RETURNED","CANCELLED",
];

export const SHIPMENT_PRIORITIES: ShipmentPriority[] = ["STANDARD", "EXPRESS", "URGENT"];

export const SHIPMENT_TYPES: ShipmentType[] = [
  "DOCUMENT","PARCEL","FRAGILE","BULKY","FOOD","ELECTRONICS",
];