"use client";

import { useEffect } from "react";

interface Props {
  onRefresh: () => void;

  interval?: number;
}

export const useRealtimeDashboard = ({
  onRefresh,

  interval = 1000 * 60,
}: Props) => {
  useEffect(() => {
    const timer = setInterval(() => {
      onRefresh();
    }, interval);

    return () => {
      clearInterval(timer);
    };
  }, [interval, onRefresh]);
};