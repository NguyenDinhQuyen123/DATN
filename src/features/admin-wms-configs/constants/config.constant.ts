import { WmsConfigCategory } from "../types/config.type";

export const CONFIG_CATEGORY_LABELS: Record<WmsConfigCategory, string> = {
  ShippingPricing:      "Phí vận chuyển",
  SlaSettings:           "Cấu hình SLA",
  ShipmentLimits:       "Giới hạn vận chuyển",
  IntegrationSettings:  "Tích hợp",
  SystemSettings:       "Hệ thống",
};

export const CONFIG_CATEGORY_COLORS: Record<WmsConfigCategory, { bg: string; text: string; border: string }> = {
  ShippingPricing:     { bg: "bg-blue-50",   text: "text-blue-700",   border: "border-blue-200"   },
  SlaSettings:         { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
  ShipmentLimits:      { bg: "bg-amber-50",  text: "text-amber-700",  border: "border-amber-200"  },
  IntegrationSettings: { bg: "bg-cyan-50",   text: "text-cyan-700",   border: "border-cyan-200"   },
  SystemSettings:      { bg: "bg-slate-50",  text: "text-slate-700",  border: "border-slate-200"  },
};

export const CONFIG_CATEGORIES: WmsConfigCategory[] = [
  "ShippingPricing",
  "SlaSettings",
  "ShipmentLimits",
  "IntegrationSettings",
  "SystemSettings",
];
