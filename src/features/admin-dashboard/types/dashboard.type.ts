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

// ─── API Raw Response Types ─────────────────────────────────────────────────

export interface DashboardDateRange {
  dateFrom?: string;
  dateTo?: string;
}

export interface CodStatisticsResponse {
  data: {
    totalCodCollected: number;
    totalCodRemitted: number;
    totalCodPending: number;
    shipmentCount: number;
    deliveredCount: number;
    returnedCount: number;
    cancelledCount: number;
    lastUpdatedAt: string;
  };
}

export interface CodByDateItem {
  date: string;
  codCollected: number;
  codRemitted: number;
  codPending: number;
  shipmentCount: number;
}

export interface CodByDateResponse {
  items: CodByDateItem[];
}

export interface CodByDriverItem {
  driverId: string;
  driverName: string;
  codCollected: number;
  codRemitted: number;
  codPending: number;
  shipmentCount: number;
}

export interface CodByDriverResponse {
  items: CodByDriverItem[];
  summary: {
    totalCompanyCodCollected: number;
    totalCompanyCodRemitted: number;
    totalCompanyCodPending: number;
    totalActiveDrivers: number;
    totalShipments: number;
  };
}

export interface ShipmentListResponse {
  data: RawShipmentItem[];
  pagination: RawPagination;
}

export interface RawShipmentItem {
  id: string;
  trackingCode: string;
  status: string;
  senderName: string;
  receiverName: string;
  receiverAddress: string;
  codAmount: number;
  shippingFee: number;
  createdAt: string;
  updatedAt: string;
  deliveredAt: string | null;
  failedAttempts: number;
  region: string;
}

export interface RawPagination {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

// ─── Internal mapped types ─────────────────────────────────────────────────

export interface RecentOrder {
  id: string;
  trackingCode: string;
  customerName: string;
  destination: string;
  status: string;
  createdAt: string;
}

export interface DelayedOrder {
  id: string;
  trackingCode: string;
  customerName: string;
  delayHours: number;
  region: string;
}