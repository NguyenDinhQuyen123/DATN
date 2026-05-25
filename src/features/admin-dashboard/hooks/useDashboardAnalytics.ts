import { useMemo } from "react";

import { calculateGrowth } from "../utils/calculateGrowth";

interface Props {
  currentOrders: number;
  previousOrders: number;

  currentRevenue: number;
  previousRevenue: number;

  successDelivered: number;
  totalDelivered: number;
}

export const useDashboardAnalytics = ({
  currentOrders,
  previousOrders,

  currentRevenue,
  previousRevenue,

  successDelivered,
  totalDelivered,
}: Props) => {
  const orderGrowth = useMemo(() => {
    return calculateGrowth(
      currentOrders,
      previousOrders
    );
  }, [currentOrders, previousOrders]);

  const revenueGrowth = useMemo(() => {
    return calculateGrowth(
      currentRevenue,
      previousRevenue
    );
  }, [currentRevenue, previousRevenue]);

  const successRate = useMemo(() => {
    if (!totalDelivered) return 0;

    return Math.round(
      (successDelivered /
        totalDelivered) *
        100
    );
  }, [
    successDelivered,
    totalDelivered,
  ]);

  return {
    orderGrowth,

    revenueGrowth,

    successRate,
  };
};