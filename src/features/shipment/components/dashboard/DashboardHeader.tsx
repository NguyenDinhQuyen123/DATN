"use client";

import { useEffect, useState } from "react";
import { useSignalRState } from "@/src/shared/hooks";

export default function DashboardHeader() {
  const { wsStatus, serverTime } = useSignalRState();

  const [localTime, setLocalTime] = useState(() => new Date());

  // Keep a live local clock ticking every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setLocalTime(new Date());
    }, 60_000);

    return () => clearInterval(timer);
  }, []);

  // Prefer server time when available, fall back to local clock
  const now = serverTime ?? localTime;

  const formattedTime = now.toLocaleString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div
          className={`h-3 w-3 rounded-full animate-pulse ${
            wsStatus === "connected" ? "bg-green-500" : "bg-gray-400"
          }`}
        />

        <p className="text-xl font-semibold">Live: {formattedTime}</p>
      </div>
    </div>
  );
}
