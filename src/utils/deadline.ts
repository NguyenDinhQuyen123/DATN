import type { Service } from "@/src/types/shipment";

export const getDeadline = (service: Service, distance: number) => {
  if (distance <= 0) return 0;

  switch (service) {
    case "SUPER":
      if (distance <= 10) return 6;
      if (distance <= 30) return 8;
      return 12;

    case "FAST":
      if (distance <= 10) return 24;
      if (distance <= 30) return 36;
      return 48;

    case "EXPRESS":
    default:
      if (distance <= 10) return 48;
      if (distance <= 30) return 60;
      return 72;
  }
};

export const getEstimatedDate = (hours: number | null) => {
  if (!hours) return null;

  const now = new Date();
  now.setHours(now.getHours() + hours);

  return now;
};

export const formatEstimatedDate = (date: Date | null) => {
  if (!date) return "Chưa xác định";

  return date.toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    // hour: "2-digit",
    // minute: "2-digit",
  });
};