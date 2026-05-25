import apiClient from "@/src/shared/lib/api-client";
import {
  DashboardDateRange,
  CodByDateResponse,
  CodByDriverResponse,
  RecentOrder,
  DelayedOrder,
  CodByDriverItem,
} from "../types/dashboard.type";

// ─── Raw response types ────────────────────────────────────────────────────────
// Backend returns ApiResponse<T>: { data: T, success, message, error, timestamp }
// The apiClient interceptor unwraps response.data, leaving the envelope body.
// So res = { data: <payload>, success, ... } and we access res.data.

// CodStatistics returns: ApiResponse<CodStatisticsDto>
// CodStatisticsDto = { totalCompletedCod, completedCount, totalPendingCod,
//                       pendingCount, totalCodAmount, totalCount }
// → res.data = the CodStatisticsDto object directly

// CodByDate returns: ApiResponse<CodByDateReportDto>
// CodByDateReportDto = { items: CodByDateItemDto[], summary, dailyTrend }
// → res.data.items = the array of date items

// CodByDriver returns: ApiResponse<CodByDriverReportDto>
// CodByDriverReportDto = { items: CodByDriverItemDto[], summary, dailyTrend }
// → res.data.items = the array of driver items

// Shipments returns: PagedApiResponse<ShipmentItem>
// → res.data = the array, res.pagination = metadata

interface RawCodStatistics {
  data: {
    totalCompletedCod: number;
    completedCount: number;
    totalPendingCod: number;
    pendingCount: number;
    totalCodAmount: number;
    totalCount: number;
  };
}

interface RawCodByDate {
  data: {
    items: Array<{
      date: string;
      codCollected: number;
      codRemitted: number;
      codPending: number;
      shipmentCount: number;
    }>;
    summary: {
      totalCompanyCodCollected: number;
      totalCompanyCodRemitted: number;
      totalCompanyCodPending: number;
      collectionRate: number;
      totalActiveDrivers: number;
      totalShipments: number;
    };
  };
}

interface RawCodByDriver {
  data: {
    items: Array<{
      driverId: string;
      driverName: string;
      codCollected: number;
      codRemitted: number;
      codPending: number;
      shipmentCount: number;
    }>;
    summary: {
      totalCompanyCodCollected: number;
      totalCompanyCodRemitted: number;
      totalCompanyCodPending: number;
      collectionRate: number;
      totalActiveDrivers: number;
      totalShipments: number;
    };
  };
}

interface RawShipmentList {
  data: Array<{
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
  }>;
  pagination: {
    currentPage: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

// ─── Mapping helpers ───────────────────────────────────────────────────────────

function calcSuccessRate(delivered: number, total: number): number {
  if (!total) return 0;
  return Math.round((delivered / total) * 100);
}

function calcFailedRate(returned: number, total: number): number {
  if (!total) return 0;
  return Math.round((returned / total) * 100);
}

function calcGrowth(current: number, previous: number): number {
  if (!previous) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

function calcOrderGrowth(
  currentCount: number,
  prevCount: number,
): number {
  return calcGrowth(currentCount, prevCount);
}

function calcRevenueGrowth(
  currentRevenue: number,
  prevRevenue: number,
): number {
  return calcGrowth(currentRevenue, prevRevenue);
}

function mapShipmentToRecentOrder(
  raw: RawShipmentList["data"][number],
): RecentOrder {
  return {
    id: raw.id,
    trackingCode: raw.trackingCode,
    customerName: raw.senderName,
    destination: raw.receiverAddress,
    status: raw.status,
    createdAt: raw.createdAt,
  };
}

function mapShipmentToDelayedOrder(
  raw: RawShipmentList["data"][number],
  now: Date,
): DelayedOrder {
  let delayHours = 0;
  if (raw.deliveredAt && raw.status === "FAILED") {
    const delivered = new Date(raw.deliveredAt);
    delayHours = Math.floor((now.getTime() - delivered.getTime()) / (1000 * 60 * 60));
  }
  return {
    id: raw.id,
    trackingCode: raw.trackingCode,
    customerName: raw.receiverName,
    delayHours,
    region: raw.region,
  };
}

function isDelayedOrder(
  item: RawShipmentList["data"][number],
): boolean {
  return item.failedAttempts > 0 || item.status === "FAILED_DELIVERY";
}

// ─── Date range helpers ───────────────────────────────────────────────────────

function buildDateRange(range: DashboardDateRange["dateFrom"]): {
  dateFrom: string;
  dateTo: string;
} {
  const now = new Date();
  const to = now.toISOString().split("T")[0];
  let from: string;

  switch (range) {
    case "7days": {
      const d = new Date(now);
      d.setDate(d.getDate() - 7);
      from = d.toISOString().split("T")[0];
      break;
    }
    case "30days": {
      const d = new Date(now);
      d.setDate(d.getDate() - 30);
      from = d.toISOString().split("T")[0];
      break;
    }
    case "12months": {
      const d = new Date(now);
      d.setFullYear(d.getFullYear() - 12);
      from = d.toISOString().split("T")[0];
      break;
    }
    default: {
      const d = new Date(now);
      d.setDate(d.getDate() - 30);
      from = d.toISOString().split("T")[0];
    }
  }

  return { dateFrom: from, dateTo: to };
}

function buildPreviousDateRange(
  range: DashboardDateRange["dateFrom"],
): { dateFrom: string; dateTo: string } {
  const now = new Date();
  const to = new Date(now);
  to.setDate(to.getDate() - 1);
  const toStr = to.toISOString().split("T")[0];
  let days = 30;

  switch (range) {
    case "7days":  days = 7;  break;
    case "30days": days = 30; break;
    case "12months": days = 365; break;
    default:       days = 30;
  }

  const from = new Date(now);
  from.setDate(from.getDate() - days * 2);
  const fromStr = from.toISOString().split("T")[0];

  return { dateFrom: fromStr, dateTo: toStr };
}

// ─── Service ─────────────────────────────────────────────────────────────────

export const dashboardService = {

  /**
   * Company-wide COD statistics — used for KPI cards.
   * Maps to: GET /api/v1/cod/statistics
   * Backend CodStatisticsDto:
   *   totalCompletedCod, completedCount — for Delivered shipments
   *   totalPendingCod, pendingCount — for non-Delivered shipments
   *   totalCodAmount = completed + pending
   *   totalCount = completedCount + pendingCount
   */
  async getCodStatistics(): Promise<RawCodStatistics["data"]> {
    const res = await apiClient.get<RawCodStatistics>("/cod/statistics");
    return res.data;
  },

  /**
   * COD summary by date — used for revenue & order trend charts.
   * Maps to: GET /api/v1/cod/by-date
   */
  async getCodByDate(
    range: DashboardDateRange["dateFrom"] = "30days",
  ): Promise<{ current: CodByDateResponse["items"]; previous: CodByDateResponse["items"] }> {
    const cur = buildDateRange(range);
    const prev = buildPreviousDateRange(range);

    const [curRes, prevRes] = await Promise.all([
      apiClient.get<RawCodByDate>("/cod/by-date", { params: cur }),
      apiClient.get<RawCodByDate>("/cod/by-date", { params: prev }),
    ]);

    return {
      current: curRes.data.items,
      previous: prevRes.data.items,
    };
  },

  /**
   * COD summary by driver — used for top shippers table.
   * Maps to: GET /api/v1/cod/by-driver
   */
  async getTopDrivers(
    range: DashboardDateRange["dateFrom"] = "30days",
    limit = 5,
  ): Promise<CodByDriverItem[]> {
    const { dateFrom, dateTo } = buildDateRange(range);
    const res = await apiClient.get<RawCodByDriver>("/cod/by-driver", {
      params: { dateFrom, dateTo },
    });
    return res.data.items.slice(0, limit);
  },

  /**
   * All shipments (paginated) — used for recent orders & delayed orders tables.
   * Maps to: GET /api/v1/shipments
   */
  async getRecentShipments(
    page = 1,
    pageSize = 10,
    range: DashboardDateRange["dateFrom"] = "30days",
  ): Promise<{ items: RecentOrder[]; total: number }> {
    const { dateFrom, dateTo } = buildDateRange(range);
    const res = await apiClient.get<RawShipmentList>("/shipments", {
      params: { page, pageSize, dateFrom, dateTo },
    });

    return {
      items: res.data.map(mapShipmentToRecentOrder),
      total: res.pagination.totalCount,
    };
  },

  /**
   * Delayed shipments — filtered from shipments list.
   */
  async getDelayedShipments(
    page = 1,
    pageSize = 10,
    range: DashboardDateRange["dateFrom"] = "30days",
  ): Promise<{ items: DelayedOrder[]; total: number }> {
    const { dateFrom, dateTo } = buildDateRange(range);
    const res = await apiClient.get<RawShipmentList>("/shipments", {
      params: { page, pageSize, dateFrom, dateTo, status: "FAILED_DELIVERY" },
    });

    const now = new Date();
    const items = res.data.filter(isDelayedOrder).map((item) =>
      mapShipmentToDelayedOrder(item, now),
    );

    return { items, total: res.pagination.totalCount };
  },

  /**
   * Build overview KPI object by merging current + previous period stats.
   */
  async getOverview(
    range: DashboardDateRange["dateFrom"] = "30days",
  ): Promise<{
    totalOrders: number;
    totalRevenue: number;
    activeShippers: number;
    successRate: number;
    failedRate: number;
    overdueOrders: number;
    orderGrowth: number;
    revenueGrowth: number;
    shipperGrowth: number;
  }> {
    const [{ current, previous }, codStats, topDrivers] = await Promise.all([
      dashboardService.getCodByDate(range),
      dashboardService.getCodStatistics(),
      dashboardService.getTopDrivers(range, 100),
    ]);

    const curTotal  = current.reduce((s, d) => s + d.shipmentCount, 0);
    const prevTotal = previous.reduce((s, d) => s + d.shipmentCount, 0);

    const curRevenue  = current.reduce((s, d) => s + d.codCollected, 0);
    const prevRevenue = previous.reduce((s, d) => s + d.codCollected, 0);

    const totalCount = codStats.totalCount || 1;
    const successRate  = calcSuccessRate(codStats.completedCount, totalCount);
    const failedRate   = calcFailedRate(codStats.pendingCount, totalCount);
    const overdueOrders = codStats.totalPendingCod > 0
      ? Math.round(codStats.totalPendingCod / 100000)
      : 0;

    return {
      totalOrders:    curTotal,
      totalRevenue:   codStats.totalCodAmount,
      activeShippers: codStats.totalPendingCod > 0 ? topDrivers.length : 0,
      successRate,
      failedRate,
      overdueOrders,
      orderGrowth:    calcOrderGrowth(curTotal, prevTotal),
      revenueGrowth:  calcRevenueGrowth(curRevenue, prevRevenue),
      shipperGrowth:  0,
    };
  },

  /**
   * Revenue trend data for line chart.
   */
  async getRevenueTrend(
    range: DashboardDateRange["dateFrom"] = "30days",
  ): Promise<Array<{ label: string; revenue: number }>> {
    const { current } = await dashboardService.getCodByDate(range);
    return current.map((d) => ({
      label: d.date,
      revenue: d.codCollected,
    }));
  },

  /**
   * Order trend data for bar chart.
   */
  async getOrderTrend(
    range: DashboardDateRange["dateFrom"] = "30days",
  ): Promise<Array<{ label: string; total: number }>> {
    const { current } = await dashboardService.getCodByDate(range);
    return current.map((d) => ({
      label: d.date,
      total: d.shipmentCount,
    }));
  },

  /**
   * Delivery status distribution for pie chart.
   */
  async getDeliveryStatus(
    range: DashboardDateRange["dateFrom"] = "30days",
  ): Promise<Array<{ name: string; value: number }>> {
    const stats = await dashboardService.getCodStatistics();
    const { completedCount, pendingCount, totalCount } = stats;
    const shipping = Math.max(0, totalCount - completedCount - pendingCount);

    return [
      { name: "Delivered", value: completedCount },
      { name: "Shipping",  value: shipping },
      { name: "Pending",   value: pendingCount },
      { name: "Returned",  value: 0 },
    ];
  },
};
