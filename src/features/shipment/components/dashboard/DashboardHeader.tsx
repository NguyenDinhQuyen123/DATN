"use client";

import { useEffect, useState } from "react";
import { useWmsSocket } from "../../hooks/useWmsSocket";

export default function DashboardHeader() {
  const HUB_URL = process.env.NEXT_PUBLIC_SIGNALR_HUB_URL;

  const { wsStatus, serverTime } = useWmsSocket(HUB_URL);

  const [localTime, setLocalTime] = useState(new Date());

  // fallback clock khi không có serverTime
  useEffect(() => {
    const timer = setInterval(() => {
      setLocalTime((prev) => new Date(prev.getTime() + 60000));
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // ưu tiên serverTime, fallback localTime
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