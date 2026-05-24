export interface DashboardOverview {
  totalOrders: number;
  totalRevenue: number;
  activeShippers: number;
  successRate: number;
  failedRate: number;
  overdueOrders: number;

  orderGrowth: number;
  revenueGrowth: number;
  shipperGrowth: number;
}

export interface OrderTrend {
  label: string;
  total: number;
}

export interface DeliveryStatus {
  delivered: number;
  shipping: number;
  pending: number;
  returned: number;
}

export interface TopShipper {
  id: number;
  name: string;
  completedOrders: number;
  successRate: number;
}

export interface DashboardAlert {
  id: number;
  type: "warning" | "error" | "success";
  message: string;
}