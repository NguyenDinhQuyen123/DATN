export const ORDER_STATUS = {
  PENDING:         "PENDING",
  COLLECTED:       "COLLECTED",
  TRANSPORTING:    "TRANSPORTING",
  ARRIVED:         "ARRIVED",
  RECEIVED:        "RECEIVED",
  IN_TRANSIT:      "IN_TRANSIT",
  OUT_FOR_DELIVERY:"OUT_FOR_DELIVERY",
  DELIVERED:       "DELIVERED",
  FAILED_DELIVERY: "FAILED_DELIVERY",
  RETURN_INITIATED: "RETURN_INITIATED",
  RETURNING:       "RETURNING",
  RETURN_COMPLETED:"RETURN_COMPLETED",
  RETURNED:        "RETURNED",
  CANCELLED:       "CANCELLED",
} as const;

export const DELIVERY_STATUS_COLORS: Record<string, string> = {
  DELIVERED:        "bg-green-100 text-green-600",
  SHIPPING:         "bg-blue-100 text-blue-600",
  PENDING:          "bg-yellow-100 text-yellow-600",
  RETURNED:         "bg-red-100 text-red-600",
  CANCELLED:        "bg-gray-100 text-gray-600",
  OUT_FOR_DELIVERY: "bg-blue-100 text-blue-600",
  IN_TRANSIT:       "bg-indigo-100 text-indigo-600",
  RETURNING:        "bg-orange-100 text-orange-600",
  DEFAULT:          "bg-gray-100 text-gray-600",
};

export const DASHBOARD_DATE_RANGES = [
  { label: "Last 7 days",   value: "7days"   },
  { label: "Last 30 days",  value: "30days"  },
  { label: "Last 12 months",value: "12months"},
] as const;

export const dashboardOverviewMockData = {
  totalOrders:   0,
  totalRevenue:  0,
  activeShippers:0,
  successRate:   0,
  failedRate:    0,
  overdueOrders: 0,
  orderGrowth:   0,
  revenueGrowth: 0,
  shipperGrowth: 0,
};
