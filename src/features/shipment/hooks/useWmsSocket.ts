"use client";

import { useEffect, useRef, useState } from "react";

type WsStatus = "connected" | "disconnected";

export function useWmsSocket(url?: string) {
  const [wsStatus, setWsStatus] = useState<WsStatus>("disconnected");
  const [serverTime, setServerTime] = useState<Date | null>(null);

  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!url) return;

    const ws = new WebSocket(`${url}/wms`);
    wsRef.current = ws;

    ws.onopen = () => setWsStatus("connected");

    ws.onclose = () => setWsStatus("disconnected");

    ws.onerror = () => setWsStatus("disconnected");

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        if (data?.serverTime) {
          setServerTime(new Date(data.serverTime));
        }
      } catch {
        // ignore parse error
      }
    };

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, [url]);

  const send = (data: unknown) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(data));
    }
  };

  return {
    wsStatus,
    serverTime,
    send,
  };
}