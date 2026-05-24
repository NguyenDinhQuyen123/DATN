"use client";

import { useCallback, useEffect, useState } from "react";
import { dashboardService } from "../services/dashboard.service";
import {
  DashboardOverview,
  RecentOrder,
  DelayedOrder,
  CodByDriverItem,
} from "../types/dashboard.type";

export type DateRange = "7days" | "30days" | "12months";

interface UseDashboardReturn {
  loading: boolean;
  overview: DashboardOverview | null;
  revenueTrend: Array<{ label: string; revenue: number }>;
  orderTrend: Array<{ label: string; total: number }>;
  deliveryStatus: Array<{ name: string; value: number }>;
  topDrivers: CodByDriverItem[];
  recentOrders: RecentOrder[];
  delayedOrders: DelayedOrder[];
  selectedRange: DateRange;
  error: string | null;

  refetch: () => void;
  setSelectedRange: (range: DateRange) => void;
}

export const useDashboard = (): UseDashboardReturn => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRange, setSelectedRange] = useState<DateRange>("30days");

  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [revenueTrend, setRevenueTrend] = useState<Array<{ label: string; revenue: number }>>([]);
  const [orderTrend, setOrderTrend] = useState<Array<{ label: string; total: number }>>([]);
  const [deliveryStatus, setDeliveryStatus] = useState<Array<{ name: string; value: number }>>([]);
  const [topDrivers, setTopDrivers] = useState<CodByDriverItem[]>([]);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [delayedOrders, setDelayedOrders] = useState<DelayedOrder[]>([]);

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [
        overviewData,
        revenueData,
        orderData,
        statusData,
        driversData,
        recentData,
        delayedData,
      ] = await Promise.all([
        dashboardService.getOverview(selectedRange),
        dashboardService.getRevenueTrend(selectedRange),
        dashboardService.getOrderTrend(selectedRange),
        dashboardService.getDeliveryStatus(selectedRange),
        dashboardService.getTopDrivers(selectedRange, 5),
        dashboardService.getRecentShipments(1, 10, selectedRange),
        dashboardService.getDelayedShipments(1, 10, selectedRange),
      ]);

      setOverview(overviewData);
      setRevenueTrend(revenueData);
      setOrderTrend(orderData);
      setDeliveryStatus(statusData);
      setTopDrivers(driversData);
      setRecentOrders(recentData.items);
      setDelayedOrders(delayedData.items);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load dashboard data";
      setError(message);
      console.error("[useDashboard] fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [selectedRange]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const handleSetSelectedRange = useCallback((range: DateRange) => {
    setSelectedRange(range);
  }, []);

  return {
    loading,
    error,
    overview,
    revenueTrend,
    orderTrend,
    deliveryStatus,
    topDrivers,
    recentOrders,
    delayedOrders,
    selectedRange,
    refetch: fetchDashboard,
    setSelectedRange: handleSetSelectedRange,
  };
};
