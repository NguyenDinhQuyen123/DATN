import type { ServiceType } from "../types/shipment.type";

// GET DEADLINE HOURS
export const getDeadline = (service: ServiceType, distance: number): number => {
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

// ADD HOURS TO CURRENT TIME
export const getEstimatedDate = (hours?: number | null): Date | null => {
  if (!hours || hours <= 0) return null;

  const result = new Date();
  result.setHours(result.getHours() + hours);

  return result;
};

// FORMAT DATE VIETNAM
export const formatEstimatedDate = (date?: Date | null): string => {
  if (!date) return "Chưa xác định";

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
};